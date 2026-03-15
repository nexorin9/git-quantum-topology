import { useRef, useEffect, useCallback } from 'react';
import * as THREE from 'three';

// Color palette for different particle states
const PARTICLE_COLORS = {
  mainBranch: 0x3366ff,
  featureBranch: 0x33cc33,
  collapsed: 0xffffff,
  superposition: 0x6666ff,
  excited: 0xff6666,
};

/**
 * Configuration for quantum effects
 */
export interface QuantumConfig {
  superpositionDecayRate: number;
  collapseThreshold: number;
  transitionEnergyBase: number;
  particleCountPerCommit: number;
}

/**
 * Default quantum configuration
 */
export const DEFAULT_QUANTUM_CONFIG: QuantumConfig = {
  superpositionDecayRate: 0.01,
  collapseThreshold: 0.8,
  transitionEnergyBase: 100,
  particleCountPerCommit: 5,
};

/**
 * Simple update function for particle animation
 */
function updateParticlePositions(
  geometry: THREE.BufferGeometry,
  position: THREE.Vector3,
  time: number
): void {
  const positionsAttr = geometry.getAttribute('position') as THREE.BufferAttribute;
  const particleCount = positionsAttr.count;
  for (let i = 0; i < particleCount; i++) {
    const radius = 0.5 + Math.sin(time * 0.002 + i * 0.5) * 0.3;
    const angle = time * 0.001 + i * 0.3;
    positionsAttr.setXYZ(
      i,
      position.x + Math.cos(angle) * radius,
      position.y + Math.sin(time * 0.0015 + i * 0.3) * 0.3,
      position.z + Math.sin(angle) * radius
    );
  }
  positionsAttr.needsUpdate = true;
}

/**
 * Create particle system for a single commit node
 */
function createCommitParticleSystem(
  position: THREE.Vector3,
  state: 'superposition' | 'collapsed' | 'excited'
): {
  particles: THREE.Points;
  update: (time: number) => void;
} {
  const particleCount = 5;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const sizes = new Float32Array(particleCount);

  let baseColor: THREE.Color;
  if (state === 'collapsed') {
    baseColor = new THREE.Color(PARTICLE_COLORS.collapsed);
  } else if (state === 'excited') {
    baseColor = new THREE.Color(PARTICLE_COLORS.excited);
  } else {
    baseColor = new THREE.Color(PARTICLE_COLORS.superposition);
  }

  for (let i = 0; i < particleCount; i++) {
    const randomness = state === 'superposition' ? 1.5 : 0.3;
    positions[i * 3] = position.x + (Math.random() - 0.5) * randomness;
    positions[i * 3 + 1] = position.y + (Math.random() - 0.5) * randomness;
    positions[i * 3 + 2] = position.z + (Math.random() - 0.5) * randomness;
    colors[i * 3] = baseColor.r + (Math.random() - 0.5) * 0.2;
    colors[i * 3 + 1] = baseColor.g + (Math.random() - 0.5) * 0.2;
    colors[i * 3 + 2] = baseColor.b + (Math.random() - 0.5) * 0.2;
    sizes[i] = state === 'superposition' ? 0.15 + Math.random() * 0.1 : 0.08 + Math.random() * 0.05;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  const material = new THREE.PointsMaterial({
    vertexColors: true,
    size: state === 'superposition' ? 0.2 : 0.1,
    transparent: true,
    opacity: state === 'collapsed' ? 1.0 : 0.7,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geometry, material);

  const update = (time: number): void => {
    if (state !== 'superposition') return;
    updateParticlePositions(geometry, position, time);
  };

  return { particles: points, update };
}

/**
 * Create particle system for merge collapse effect
 */
function createCollapseEffect(
  sourcePositions: THREE.Vector3[],
  targetPosition: THREE.Vector3
): {
  particles: THREE.Points;
  update: (progress: number) => boolean;
} {
  const totalParticles = Math.max(sourcePositions.length * 2, 20);
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(totalParticles * 3);
  const targetPositions = new Float32Array(totalParticles * 3);
  const sizeArray = new Float32Array(totalParticles);

  let index = 0;
  sourcePositions.forEach((sourcePos) => {
    positions[index * 3] = sourcePos.x;
    positions[index * 3 + 1] = sourcePos.y;
    positions[index * 3 + 2] = sourcePos.z;
    targetPositions[index * 3] = targetPosition.x;
    targetPositions[index * 3 + 1] = targetPosition.y;
    targetPositions[index * 3 + 2] = targetPosition.z;
    sizeArray[index] = 0.15;
    index++;

    positions[index * 3] = sourcePos.x + (Math.random() - 0.5) * 0.3;
    positions[index * 3 + 1] = sourcePos.y + (Math.random() - 0.5) * 0.3;
    positions[index * 3 + 2] = sourcePos.z + (Math.random() - 0.5) * 0.3;
    targetPositions[index * 3] = targetPosition.x;
    targetPositions[index * 3 + 1] = targetPosition.y;
    targetPositions[index * 3 + 2] = targetPosition.z;
    sizeArray[index] = 0.12;
    index++;
  });

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('targetPosition', new THREE.BufferAttribute(targetPositions, 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizeArray, 1));

  const colors = new Float32Array(totalParticles * 3);
  const color = new THREE.Color(PARTICLE_COLORS.collapsed);
  for (let i = 0; i < totalParticles; i++) {
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    vertexColors: true,
    size: 0.15,
    transparent: true,
    opacity: 1.0,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geometry, material);

  let isComplete = false;

  const update = (progress: number): boolean => {
    if (isComplete) return false;
    const positionsAttr = geometry.getAttribute('position') as THREE.BufferAttribute;
    const targetAttr = geometry.getAttribute('targetPosition') as THREE.BufferAttribute;
    const easeProgress = 1 - Math.pow(1 - progress, 3);

    for (let i = 0; i < totalParticles; i++) {
      const currentX = positionsAttr.getX(i);
      const currentY = positionsAttr.getY(i);
      const currentZ = positionsAttr.getZ(i);
      const targetX = targetAttr.getX(i);
      const targetY = targetAttr.getY(i);
      const targetZ = targetAttr.getZ(i);
      positionsAttr.setXYZ(
        i,
        currentX + (targetX - currentX) * easeProgress * 0.2,
        currentY + (targetY - currentY) * easeProgress * 0.2,
        currentZ + (targetZ - currentZ) * easeProgress * 0.2
      );
    }
    positionsAttr.needsUpdate = true;
    return !(isComplete = progress >= 0.95);
  };

  return { particles: points, update };
}

/**
 * Create particle system for rebase transition effect
 */
function createRebaseTransition(
  fromPosition: THREE.Vector3,
  toPosition: THREE.Vector3
): {
  particles: THREE.Group;
  update: (progress: number) => boolean;
} {
  const particleCount = 5;
  const group = new THREE.Group();

  const pathCurve = new THREE.QuadraticBezierCurve3(
    fromPosition,
    new THREE.Vector3(
      (fromPosition.x + toPosition.x) / 2,
      (fromPosition.y + toPosition.y) / 2 + 2,
      (fromPosition.z + toPosition.z) / 2
    ),
    toPosition
  );

  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const sizes = new Float32Array(particleCount);

  const baseColor = new THREE.Color(PARTICLE_COLORS.excited);
  const colors = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    const t = (i / particleCount) % 1;
    const point = pathCurve.getPoint(t);
    positions[i * 3] = point.x;
    positions[i * 3 + 1] = point.y;
    positions[i * 3 + 2] = point.z;
    sizes[i] = 0.12;
    colors[i * 3] = baseColor.r;
    colors[i * 3 + 1] = baseColor.g;
    colors[i * 3 + 2] = baseColor.b;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    vertexColors: true,
    size: 0.12,
    transparent: true,
    opacity: 1.0,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geometry, material);
  group.add(points);

  const trailGeometry = new THREE.BufferGeometry().setFromPoints([
    fromPosition,
    new THREE.Vector3(
      (fromPosition.x + toPosition.x) / 2,
      (fromPosition.y + toPosition.y) / 2 + 2,
      (fromPosition.z + toPosition.z) / 2
    ),
    toPosition,
  ]);
  const trailMaterial = new THREE.LineBasicMaterial({
    color: PARTICLE_COLORS.excited,
    transparent: true,
    opacity: 0.5,
    linewidth: 2,
  });
  const trail = new THREE.Line(trailGeometry, trailMaterial);
  group.add(trail);

  let isComplete = false;

  const update = (progress: number): boolean => {
    if (isComplete) return false;
    const positionsAttr = geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < particleCount; i++) {
      const t = ((i / particleCount) + progress * 0.1) % 1;
      const point = pathCurve.getPoint(t);
      positionsAttr.setXYZ(i, point.x, point.y, point.z);
    }
    positionsAttr.needsUpdate = true;
    return !(isComplete = progress >= 1.0);
  };

  return { particles: group, update };
}

/**
 * Props interface for QuantumParticles component
 */
export interface QuantumParticlesProps {
  commits: Array<{ sha: string; date: Date; parents: string[] }>;
  branches: Array<{ name: string; head: string; isMain: boolean }>;
  commitPositions: Map<string, THREE.Vector3>;
  config?: QuantumConfig;
}

/**
 * QuantumParticles component - displays quantum particle effects for Git commits
 *
 * Features:
 * - Superposition particles for branch heads (fuzzy cloud effect)
 * - Collapse animation for merge operations
 * - Transition animation for rebase operations
 *
 * Particle colors:
 * - Blue: Main branch
 * - Green: Feature branches
 * - White: Collapsed state
 * - Purple: Superposition state
 * - Red: Excited/transition state
 */
export function QuantumParticles({
  commits,
  branches,
  commitPositions,
}: QuantumParticlesProps) {
  const particlesRef = useRef<THREE.Group>(null);
  const updateCallbacksRef = useRef<Map<string, (time: number) => void>>(new Map());
  const collapseEffectsRef = useRef<Map<string, { particles: THREE.Points; update: (progress: number) => boolean }>>(new Map());
  const transitionEffectsRef = useRef<Map<string, { particles: THREE.Group; update: (progress: number) => boolean }>>(new Map());
  const animationFrameRef = useRef<number>();
  const disposeObjectRef = useRef<(obj: THREE.Object3D) => void>();

  // Dispose geometry and material safely - use function declaration to allow recursion
  // Then wrap in useCallback to avoid dependency changes
  useEffect(() => {
    function _disposeObject(obj: THREE.Object3D) {
      if (obj instanceof THREE.Points) {
        obj.geometry?.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => (m as THREE.Material).dispose());
        } else {
          obj.material?.dispose();
        }
      } else if (obj instanceof THREE.Group) {
        obj.children.forEach(_disposeObject);
      } else if (obj instanceof THREE.Mesh) {
        obj.geometry?.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => (m as THREE.Material).dispose());
        } else {
          obj.material?.dispose();
        }
      } else if (obj instanceof THREE.Line) {
        obj.geometry?.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => (m as THREE.Material).dispose());
        } else {
          obj.material?.dispose();
        }
      }
    }
    disposeObjectRef.current = _disposeObject;
  }, []);

  const disposeObject = useCallback((obj: THREE.Object3D) => {
    if (disposeObjectRef.current) {
      disposeObjectRef.current(obj);
    }
  }, []);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!particlesRef.current) return;

    const group = particlesRef.current;

    group.children.forEach((child) => {
      group.remove(child);
      disposeObject(child);
    });
    updateCallbacksRef.current.clear();
    collapseEffectsRef.current.clear();
    transitionEffectsRef.current.clear();

    commits.forEach((commit) => {
      const position = commitPositions.get(commit.sha);
      if (!position) return;

      const branch = branches.find((b) => b.head === commit.sha);
      const state = branch ? 'superposition' : 'collapsed';

      const { particles, update } = createCommitParticleSystem(
        position,
        state
      );
      group.add(particles);
      updateCallbacksRef.current.set(commit.sha, update);
    });

    return () => {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      const currentGroup = particlesRef.current;
      if (currentGroup) {
        currentGroup.children.forEach(disposeObject);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [commits, branches, commitPositions]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const animate = (time: number) => {
      if (!particlesRef.current) {
        animationFrameRef.current = requestAnimationFrame(animate);
        return;
      }

      updateCallbacksRef.current.forEach((update) => {
        update(time);
      });

      collapseEffectsRef.current.forEach(({ particles, update }, key) => {
        const group = particlesRef.current;
        if (group && !group.children.includes(particles)) {
          group.add(particles);
        }
        const progress = (time % 2000) / 2000;
        if (!update(progress)) {
          particlesRef.current?.remove(particles);
          disposeObject(particles);
          collapseEffectsRef.current.delete(key);
        }
      });

      transitionEffectsRef.current.forEach(({ particles, update }, key) => {
        const group = particlesRef.current;
        if (group && !group.children.includes(particles)) {
          group.add(particles);
        }
        const progress = (time % 3000) / 3000;
        if (!update(progress)) {
          particlesRef.current?.remove(particles);
          disposeObject(particles);
          transitionEffectsRef.current.delete(key);
        }
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [disposeObject]);

  // Trigger a particle effect for a merge collapse
  const _triggerCollapse = useCallback((sourceShas: string[], targetSha: string) => {
    const group = particlesRef.current;
    if (!group) return;

    const sourcePositions = sourceShas
      .map((sha) => commitPositions.get(sha))
      .filter((p): p is THREE.Vector3 => !!p);

    if (sourcePositions.length === 0) return;

    const targetPosition = commitPositions.get(targetSha);
    if (!targetPosition) return;

    const { particles, update } = createCollapseEffect(
      sourcePositions,
      targetPosition
    );

    const effectKey = `collapse-${targetSha}-${Date.now()}`;
    collapseEffectsRef.current.set(effectKey, { particles, update });

    const checkComplete = () => {
      if (update(1.0)) {
        requestAnimationFrame(checkComplete);
      } else {
        group?.remove(particles);
        disposeObject(particles);
        collapseEffectsRef.current.delete(effectKey);
      }
    };
    checkComplete();
  }, [commitPositions, disposeObject]);

  // Trigger a particle effect for a rebase transition
  const _triggerTransition = useCallback((fromSha: string, toSha: string) => {
    const group = particlesRef.current;
    if (!group) return;

    const fromPosition = commitPositions.get(fromSha);
    const toPosition = commitPositions.get(toSha);

    if (!fromPosition || !toPosition) return;

    const { particles, update } = createRebaseTransition(
      fromPosition,
      toPosition
    );

    const effectKey = `transition-${fromSha}-${toSha}-${Date.now()}`;
    transitionEffectsRef.current.set(effectKey, { particles, update });

    const checkComplete = () => {
      if (update(1.0)) {
        requestAnimationFrame(checkComplete);
      } else {
        group?.remove(particles);
        disposeObject(particles);
        transitionEffectsRef.current.delete(effectKey);
      }
    };
    checkComplete();
  }, [commitPositions, disposeObject]);

  // Clear all effects
  const _clearEffects = useCallback(() => {
    const group = particlesRef.current;
    if (!group) return;

    collapseEffectsRef.current.forEach(({ particles }) => {
      group?.remove(particles);
      disposeObject(particles);
    });
    collapseEffectsRef.current.clear();

    transitionEffectsRef.current.forEach(({ particles }) => {
      group?.remove(particles);
      disposeObject(particles);
    });
    transitionEffectsRef.current.clear();
  }, [disposeObject]);

  useEffect(() => {
    if (commits.length > 2 && branches.length > 1) {
      const firstBranch = branches[0];
      const secondBranch = branches[1];
      if (firstBranch && secondBranch) {
        _triggerTransition(firstBranch.head, secondBranch.head);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [commits.length, branches.length, _triggerTransition]);

  return (
    <div ref={particlesRef as unknown as React.RefObject<HTMLDivElement>} style={{ display: 'none' }}>
      {/* This component manages particle systems via ref */}
    </div>
  );
};

/**
 * Hook to access quantum particle effects
 */
export function useQuantumParticles() {
  return {
    triggerCollapse: (_sourceShas: string[], _targetSha: string) => {},
    triggerTransition: (_fromSha: string, _toSha: string) => {},
    clearEffects: () => {},
  };
}
