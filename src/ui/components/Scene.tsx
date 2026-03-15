import { useRef, useEffect, useMemo, forwardRef } from 'react';
import * as THREE from 'three';
// @ts-expect-error - OrbitControls type is not in @types/three
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import type { Commit } from '@core/types';

// Props interfaces for SceneContent component
interface ThreeSceneContentProps {
  commits: Commit[];
  selectedCommit?: string | null;
}

// Props interfaces for main Scene component
interface ThreeSceneProps {
  commits: Commit[];
  selectedCommit?: string | null;
  onSelectCommit?: (sha: string) => void;
}

// Helper function to compute commit positions in a hierarchical layout
function computeCommitPositions(commits: Commit[]): Map<string, THREE.Vector3> {
  const positions = new Map<string, THREE.Vector3>();
  const levelHeight = 2;
  const nodeSpacing = 1.5;

  // Group commits by level (depth in graph)
  const commitMap = new Map(commits.map(c => [c.sha, c]));
  const levels = new Map<number, Commit[]>();

  // Calculate depth for each commit
  const depths = new Map<string, number>();
  const visited = new Set<string>();

  const calculateDepth = (sha: string, depth = 0): number => {
    if (depths.has(sha)) return depths.get(sha)!;

    if (visited.has(sha)) {
      // Cycle detected, return current depth
      return depth;
    }

    visited.add(sha);
    const commit = commitMap.get(sha);
    if (!commit || commit.parents.length === 0) {
      depths.set(sha, depth);
      return depth;
    }

    const maxParentDepth = Math.max(
      ...commit.parents.map(parent => calculateDepth(parent, depth + 1))
    );
    depths.set(sha, maxParentDepth);
    return maxParentDepth;
  };

  // Build levels
  commits.forEach(commit => {
    const depth = calculateDepth(commit.sha);
    if (!levels.has(depth)) {
      levels.set(depth, []);
    }
    levels.get(depth)!.push(commit);
  });

  // Assign positions
  levels.forEach((levelCommits, depth) => {
    levelCommits.sort((a, b) => a.date.getTime() - b.date.getTime());

    const startIndex = -((levelCommits.length - 1) * nodeSpacing) / 2;

    levelCommits.forEach((commit, index) => {
      const x = startIndex + index * nodeSpacing;
      const z = depth * levelHeight;
      positions.set(commit.sha, new THREE.Vector3(x, 0, z));
    });
  });

  return positions;
}

// SceneContentWithRef component - forward ref to Three.js Group
// This component creates and manages Three.js objects via useEffect
// The ref allows parent to access the Group without accessing ref.current during render
const SceneContentWithRef = forwardRef<THREE.Group, ThreeSceneContentProps>(
  ({ commits, selectedCommit }, ref) => {
    const internalGroupRef = useRef<THREE.Group | null>(null);
    const commitNodeObjectsRef = useRef<Map<string, THREE.Object3D>>(new Map());
    const linkObjectsRef = useRef<THREE.Line[]>([]);
    const effectsTriggeredRef = useRef<number>(0);
    const dataHashRef = useRef<string>('');

    // Compute positions once
    const commitPositions = useMemo(() => {
      return computeCommitPositions(commits);
    }, [commits]);

    // Use effect to manage Three.js objects
    // This runs after render, so we don't access ref.current during render
    useEffect(() => {
      // Store the data hash for comparison
      const newDataHash = JSON.stringify(commits.map(c => c.sha)) + String(selectedCommit);
      const hasChanged = newDataHash !== dataHashRef.current;
      dataHashRef.current = newDataHash;

      if (!internalGroupRef.current) {
        // Initialize group on first effect
        internalGroupRef.current = new THREE.Group();
        // Forward ref to parent
        if (ref && 'current' in ref) {
          ref.current = internalGroupRef.current;
        }
      }

      const group = internalGroupRef.current;

      if (hasChanged || effectsTriggeredRef.current === 0) {
        effectsTriggeredRef.current += 1;

        // Clear existing objects from group
        const existingChildren = Array.from(group.children);
        existingChildren.forEach(obj => group.remove(obj));

        commitNodeObjectsRef.current.clear();
        linkObjectsRef.current = [];

        // Create new nodes
        commits.forEach(commit => {
          const position = commitPositions.get(commit.sha);
          if (!position) return;

          const isSelected = commit.sha === selectedCommit;

          // Create node mesh
          const geometry = new THREE.SphereGeometry(0.3, 32, 32);
          const color = isSelected ? 0xffff00 : 0x3366ff;
          const emissive = isSelected ? 0x444400 : 0x000000;

          const material = new THREE.MeshStandardMaterial({
            color,
            emissive,
          });

          const mesh = new THREE.Mesh(geometry, material);
          mesh.position.copy(position);
          mesh.castShadow = true;
          mesh.receiveShadow = true;

          // Store reference
          commitNodeObjectsRef.current.set(commit.sha, mesh);
          group.add(mesh);

          // Create light for selected nodes
          if (isSelected) {
            const light = new THREE.PointLight(0xffff00, 1, 3);
            light.position.set(position.x, position.y + 0.5, position.z);
            commitNodeObjectsRef.current.set(`light-${commit.sha}`, light);
            group.add(light);
          }

          // Create connection lines to parents
          commit.parents.forEach(parentSha => {
            const parentPosition = commitPositions.get(parentSha);
            if (!parentPosition) return;

            const start = position;
            const end = parentPosition;
            const mid = new THREE.Vector3()
              .copy(start)
              .lerp(end, 0.5);
            mid.y += 0.5; // Add curve height

            const points = [start, mid, end];
            const geometryObj = new THREE.BufferGeometry().setFromPoints(points);
            const materialObj = new THREE.LineBasicMaterial({ color: 0x888888, linewidth: 2 });

            const line = new THREE.Line(geometryObj, materialObj);
            line.userData = { sha: commit.sha, parentSha };
            linkObjectsRef.current.push(line);
            group.add(line);
          });
        });
      }

      // Cleanup is handled by Three.js disposal
    }, [commits, commitPositions, selectedCommit, ref]);

    // This component returns null - it only manages Three.js objects via effects
    // The ref is used to expose the Group to parent组件
    return null;
  }
);

SceneContentWithRef.displayName = 'SceneContentWithRef';

// Main Scene component
// eslint-disable-next-line react/prop-types
const Scene: React.FC<ThreeSceneProps> = ({ commits, selectedCommit, onSelectCommit: _onSelectCommit }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const requestRef = useRef<number>();
  const sceneContentRef = useRef<THREE.Group | null>(null);

  // Initialize Three.js scene
  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a1a);

    // Create the scene content group and add it to the scene
    const contentGroup = new THREE.Group();
    sceneContentRef.current = contentGroup;
    scene.add(contentGroup);

    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 10, 20);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 5;
    controls.maxDistance = 50;
    controlsRef.current = controls;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 1.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 2);
    pointLight.position.set(10, 10, 10);
    pointLight.castShadow = true;
    scene.add(pointLight);

    const backLight = new THREE.PointLight(0x6666ff, 1);
    backLight.position.set(-10, 5, -10);
    scene.add(backLight);

    // Grid helper
    const gridHelper = new THREE.GridHelper(50, 25, 0x333333, 0x111111);
    gridHelper.position.y = -2;
    scene.add(gridHelper);

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current || !cameraRef.current || !rendererRef.current) return;

      cameraRef.current.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation loop
    const animate = () => {
      requestRef.current = requestAnimationFrame(animate);

      if (controlsRef.current) {
        controlsRef.current.update();
      }

      if (rendererRef.current && cameraRef.current && sceneRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };

    animate();

    // Cleanup - copy ref to variable inside effect to avoid closure issues
    const currentContainer = containerRef.current;
    const currentRenderer = rendererRef.current;

    return () => {
      window.removeEventListener('resize', handleResize);
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
      if (currentRenderer && currentRenderer.domElement && currentContainer) {
        currentRenderer.dispose();
        if (currentContainer.contains(currentRenderer.domElement)) {
          currentContainer.removeChild(currentRenderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        cursor: 'grab',
      }}
    >
      <div style={{ position: 'absolute', top: 10, left: 10, color: 'white', pointerEvents: 'none' }}>
        <h3 style={{ margin: '0 0 5px 0', fontSize: '16px' }}>Git Quantum Topology</h3>
        <p style={{ margin: 0, fontSize: '12px', opacity: 0.8 }}>
          Left click: Rotate | Right click: Pan | Scroll: Zoom
        </p>
      </div>
      {/* Use the forwardRef component to manage Three.js content */}
      <SceneContentWithRef
        commits={commits}
        selectedCommit={selectedCommit}
      />
    </div>
  );
};

export default Scene;
