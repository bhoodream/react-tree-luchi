import { Tree } from "./components/Tree/Tree";
import { Instruction } from "./components/Instruction/Instruction";
import data from "./data.json";

import "./index.css";

export default function App() {
  return (
    <>
      <Tree data={data} />
      <hr />
      <Instruction />
    </>
  );
}
