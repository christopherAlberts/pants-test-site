import React from 'react';
import { useNavigation } from '../Navigation';
import { RoomType } from '../../types';
import { NavSign } from './Interactables';
import { DoubleSide } from 'three';

export const House = () => {
  const { currentRoom, navigateTo } = useNavigation();

  // Material Colors
  const wallColor = '#F2EFE9';
  const floorColor = '#C19A6B'; // Warm wood
  const woodColor = '#8B4513';

  return (
    <group>
      {/* --- MAIN FLOOR --- */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color={floorColor} roughness={0.7} />
      </mesh>

      {/* Ceiling (prevents seeing sky from inside) */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 8, 0]} castShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color={wallColor} side={DoubleSide} />
      </mesh>

      {/* --- WALLS --- */}

      {/* Back Wall (Living Room Back) */}
      <group position={[0, 4, -10]}>
        <mesh position={[-6, 0, 0]}>
            <boxGeometry args={[12, 8, 1]} />
            <meshStandardMaterial color={wallColor} />
        </mesh>
        <mesh position={[6, 0, 0]}>
            <boxGeometry args={[12, 8, 1]} />
            <meshStandardMaterial color={wallColor} />
        </mesh>
        {/* Door Header */}
        <mesh position={[0, 3, 0]}>
            <boxGeometry args={[6, 2, 1]} />
            <meshStandardMaterial color={wallColor} />
        </mesh>
      </group>
      
      {/* Left Wall (Wardrobe Side) */}
      <group position={[-20, 4, 0]} rotation={[0, Math.PI/2, 0]}>
         <mesh>
             <boxGeometry args={[40, 8, 1]} />
             <meshStandardMaterial color={wallColor} />
         </mesh>
      </group>

      {/* Right Wall (Library Side) */}
      <group position={[20, 4, 0]} rotation={[0, -Math.PI/2, 0]}>
         <mesh>
            <boxGeometry args={[40, 8, 1]} />
            <meshStandardMaterial color={wallColor} />
         </mesh>
      </group>

      {/* --- NAVIGATION SIGNS --- */}
      
      {/* In Living Room */}
      <NavSign 
        text="Shop" 
        position={[-8, 2.5, -2]} 
        rotation={[0, 0.3, 0]}
        onClick={() => navigateTo(RoomType.WARDROBE)} 
      />
      
      <NavSign 
        text="Story" 
        position={[8, 2.5, -2]} 
        rotation={[0, -0.3, 0]}
        onClick={() => navigateTo(RoomType.LIBRARY)} 
      />

      <NavSign 
        text="Office" 
        position={[0, 3, -9]} 
        onClick={() => navigateTo(RoomType.OFFICE)} 
      />

      {/* In WARDROBE - Back Button */}
      {currentRoom === RoomType.WARDROBE && (
        <NavSign 
          text="Lounge" 
          position={[-8, 2, 4]} 
          rotation={[0, Math.PI/1.2, 0]}
          onClick={() => navigateTo(RoomType.LIVING_ROOM)} 
        />
      )}

      {/* In LIBRARY - Back Button */}
      {currentRoom === RoomType.LIBRARY && (
        <NavSign 
          text="Lounge" 
          position={[8, 2, 4]} 
          rotation={[0, -Math.PI/1.2, 0]}
          onClick={() => navigateTo(RoomType.LIVING_ROOM)} 
        />
      )}

       {/* In OFFICE - Back Button */}
       {currentRoom === RoomType.OFFICE && (
        <NavSign 
          text="Lounge" 
          position={[0, 1.5, -5]} 
          rotation={[0, 0, 0]}
          onClick={() => navigateTo(RoomType.LIVING_ROOM)} 
        />
      )}


      {/* --- DECOR --- */}

      {/* WARDROBE ROOM DECOR */}
      <group position={[-15, 0, 0]}>
         {/* Rug */}
         <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
            <circleGeometry args={[5, 32]} />
            <meshStandardMaterial color="#D2B48C" roughness={1} />
         </mesh>
         {/* Corner plant pot stand */}
         <mesh position={[-4, 0.5, -4]}>
             <cylinderGeometry args={[0.5, 0.4, 1]} />
             <meshStandardMaterial color="#8B4513" />
         </mesh>
      </group>

       {/* LIBRARY ROOM DECOR */}
       <group position={[15, 0, 0]}>
         <mesh position={[4, 2, -2]} castShadow>
             <boxGeometry args={[1, 4, 6]} />
             <meshStandardMaterial color={woodColor} roughness={0.6} />
         </mesh>
      </group>

      {/* OFFICE ROOM DECOR */}
       <group position={[0, 0, -14]}>
         <mesh position={[0, 1, 0]} castShadow>
             <boxGeometry args={[5, 0.2, 2.5]} />
             <meshStandardMaterial color={woodColor} roughness={0.5} />
         </mesh>
         {/* Table Legs */}
         <mesh position={[-2, 0.5, 1]}>
            <cylinderGeometry args={[0.1, 0.1, 1]} />
            <meshStandardMaterial color="#333" />
         </mesh>
         <mesh position={[2, 0.5, 1]}>
            <cylinderGeometry args={[0.1, 0.1, 1]} />
            <meshStandardMaterial color="#333" />
         </mesh>
         <mesh position={[-2, 0.5, -1]}>
            <cylinderGeometry args={[0.1, 0.1, 1]} />
            <meshStandardMaterial color="#333" />
         </mesh>
         <mesh position={[2, 0.5, -1]}>
            <cylinderGeometry args={[0.1, 0.1, 1]} />
            <meshStandardMaterial color="#333" />
         </mesh>
      </group>

      {/* Pillars for visual interest */}
      <mesh position={[-6, 4, 4]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 8]} />
        <meshStandardMaterial color={wallColor} />
      </mesh>
      <mesh position={[6, 4, 4]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 8]} />
        <meshStandardMaterial color={wallColor} />
      </mesh>

    </group>
  );
};