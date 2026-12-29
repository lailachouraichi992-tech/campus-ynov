import { Routes, Route } from "react-router-dom";

import Campus from "./components/campus";






function routes() {
  return (
    <Routes>
      <Route path="/" element={<Campus />} />

      <Route path="/campus" element={<Campus />} />
    
    </Routes>
  );
}

export default routes;