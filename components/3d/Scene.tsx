import React, { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars, Cloud, Text } from '@react-three/drei';
import * as THREE from 'three';
import { House } from './House';
import { WardrobeRack } from './Interactables';
import { useNavigation } from '../Navigation';
import { CAMERA_POSITIONS, RoomType, Product } from '../../types';

function CameraController() {
  const { currentRoom } = useNavigation();
  const { camera } = useThree();
  const targetVec = useRef(new THREE.Vector3(0, 0, 0));
  const posVec = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => {
    const targetConfig = CAMERA_POSITIONS[currentRoom];
    posVec.current.set(...targetConfig.position);
    targetVec.current.set(...targetConfig.target);
  }, [currentRoom]);

  useFrame((state, delta) => {
    // Smoothly interpolate camera position
    state.camera.position.lerp(posVec.current, delta * 2);
    
    // Smoothly look at target
    const currentLookAt = new THREE.Vector3();
    state.camera.getWorldDirection(currentLookAt).add(state.camera.position);
    
    const newLookAt = currentLookAt.lerp(targetVec.current, delta * 3);
    state.camera.lookAt(newLookAt);
  });

  return null;
}

interface SceneProps {
    onSelectProduct: (p: Product) => void;
}

export const Scene = ({ onSelectProduct }: SceneProps) => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas 
        shadows 
        camera={{ position: [0, 5, 15], fov: 50 }}
        gl={{ antialias: true }}
        onCreated={(state) => {
          // Ensure events are enabled
          state.gl.domElement.style.touchAction = 'none';
        }}
      >
        <CameraController />
        
        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 20, 5]} intensity={1.2} castShadow shadow-mapSize={[1024, 1024]} />
        <directionalLight position={[-10, 10, -5]} intensity={0.4} />
        <pointLight position={[0, 10, 0]} intensity={0.3} color="#FFE5B4" />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <Cloud opacity={0.5} speed={0.4} width={10} depth={1.5} segments={20} position={[0, 10, -20]} />
        <color attach="background" args={['#F2EFE9']} />
        
        {/* The House Content */}
        <House />
        
        {/* Room Contents */}
        <WardrobeRack onSelect={onSelectProduct} />

        {/* Living Room Floating Text */}
        <group position={[0, 2, 0]}>
             <Text 
               position={[0, 0, 0]} 
               fontSize={1} 
               color="#E07A5F" 
               anchorX="center"
             >
                LINEN & SALT
             </Text>
             <Text 
               position={[0, -0.8, 0]} 
               fontSize={0.3} 
               color="#333" 
               anchorX="center"
             >
                Est. 2024
             </Text>
        </group>
        
         {/* Office / Contact Props */}
         <group position={[0, 2.5, -12]}>
            <Text fontSize={0.5} color="#333" anchorX="center" font="">Get In Touch</Text>
            <mesh position={[0, -1, 0]} rotation={[-0.2, 0, 0]}>
               <boxGeometry args={[1, 0.05, 0.7]} />
               <meshStandardMaterial color="white" />
            </mesh>
         </group>

         {/* Library / About Props */}
         <group position={[12, 2.5, 0]} rotation={[0, -Math.PI/2, 0]}>
            <Text fontSize={0.5} color="#333" anchorX="center" font="">Our Story</Text>
         </group>

      </Canvas>
    </div>
  );
};
