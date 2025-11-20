import React, { useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import { PRODUCTS, Product } from '../../types';

interface PantProps {
  product: Product;
  position: [number, number, number];
  onClick: (p: Product) => void;
}

const Pant: React.FC<PantProps> = ({ product, position, onClick }) => {
  const [hovered, setHover] = useState(false);
  
  useFrame((state) => {
    // Gentle sway logic could go here
  });

  return (
    <group 
      position={position} 
      onClick={(e) => { e.stopPropagation(); onClick(product); }}
      onPointerOver={() => { document.body.style.cursor = 'pointer'; setHover(true); }}
      onPointerOut={() => { document.body.style.cursor = 'auto'; setHover(false); }}
    >
      {/* Hanger */}
      <mesh position={[0, 0.75, 0]}>
         <torusGeometry args={[0.1, 0.01, 8, 16, Math.PI]} />
         <meshStandardMaterial color="#888" />
      </mesh>
      
      {/* The Pant Fabric */}
      <mesh position={[0, 0, 0]} scale={hovered ? 1.05 : 1}>
        <boxGeometry args={[0.8, product.fit === 'long' ? 1.5 : 0.8, 0.1]} />
        <meshStandardMaterial color={product.color} roughness={0.9} />
      </mesh>

      {/* Price Tag */}
      <group position={[0.3, 0.2, 0.1]}>
        <mesh rotation={[0, 0, -0.2]}>
           <planeGeometry args={[0.2, 0.3]} />
           <meshBasicMaterial color="#fff" />
        </mesh>
        <Text 
          position={[0, 0, 0.01]} 
          fontSize={0.1} 
          color="black" 
          rotation={[0, 0, -0.2]}
          anchorX="center" 
          anchorY="middle"
        >
          ${product.price}
        </Text>
      </group>
    </group>
  );
};

interface NavSignProps {
  text: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  onClick: () => void;
  color?: string;
}

export const NavSign = ({ text, position, rotation = [0, 0, 0], onClick, color = "#333" }: NavSignProps) => {
  const [hovered, setHover] = useState(false);

  const handleClick = (e: any) => {
    e.stopPropagation();
    console.log('NavSign clicked:', text);
    onClick();
  };

  const handlePointerOver = (e: any) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    setHover(true);
  };

  const handlePointerOut = () => {
    document.body.style.cursor = 'auto';
    setHover(false);
  };

  return (
    <group 
      position={position} 
      rotation={rotation as [number, number, number]}
    >
       {/* Large invisible hit area for better clickability */}
       <mesh 
         onClick={handleClick}
         onPointerOver={handlePointerOver}
         onPointerOut={handlePointerOut}
       >
          <planeGeometry args={[text.length * 0.9, 1.5]} />
          <meshBasicMaterial transparent opacity={0} />
       </mesh>
       <Text 
         fontSize={hovered ? 0.7 : 0.6} 
         color={hovered ? "#E07A5F" : color} 
         anchorX="center" 
         anchorY="middle"
         raycast={() => null}
       >
         {text}
       </Text>
       {hovered && (
         <mesh position={[0, -0.4, 0]}>
            <planeGeometry args={[text.length * 0.3, 0.02]} />
            <meshBasicMaterial color="#E07A5F" />
         </mesh>
       )}
    </group>
  );
};

export const WardrobeRack = ({ onSelect }: { onSelect: (p: Product) => void }) => {
  return (
    <group position={[-15, 2, 0]}>
      {PRODUCTS.map((p, i) => (
        <Pant 
          key={p.id} 
          product={p} 
          position={[(i - 1.5) * 1.2, 0, 0] as [number, number, number]} 
          onClick={onSelect}
        />
      ))}
      <Text position={[0, 2.5, 0]} fontSize={0.4} color="#555">
        Fall Collection
      </Text>
    </group>
  );
};