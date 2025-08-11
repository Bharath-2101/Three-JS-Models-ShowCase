import { MeshTransmissionMaterial, Text } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import Space from "/fonts/SpaceGrotesk-Regular.ttf";

const Model = () => {
  const boxRef = useRef();
  useFrame(() => {
    boxRef.current.rotation.x += 0.02;
    boxRef.current.rotation.y += 0.02;
    boxRef.current.rotation.z += 0.02;
  });
  const { viewport } = useThree();

  return (
    <group scale={viewport.width / 40}>
      <Text position={[0, 2, -5]} fontSize={3} font={Space} fontWeight={900}>
        404
      </Text>
      <Text position={[0, -2, -5]} fontSize={3} font={Space} fontWeight={900}>
        NOT FOUND!
      </Text>
      <mesh ref={boxRef}>
        <torusGeometry args={[4, 2, 16, 100]} />
        <MeshTransmissionMaterial
          transmission={1}
          roughness={0.07}
          thickness={0.89}
          ior={1}
          chromaticAberration={0.1}
          backside={true}
        />
      </mesh>
    </group>
  );
};

export default Model;
