import { Canvas } from "@react-three/fiber";
import React from "react";
import Model from "./Components/Model";
import { Environment } from "@react-three/drei";

const App = () => {
  return (
    <div style={{ height: "100vh", width: "100vw" }}>
      <Canvas camera={{ position: [0, 0, 20], fov: 50 }}>
        <color attach="background" args={["#222"]} />
        <Environment preset="city" />
        <Model />
      </Canvas>
    </div>
  );
};

export default App;
