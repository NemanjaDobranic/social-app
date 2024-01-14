import React, { createElement } from "react";
import { createRoot } from "react-dom/client";
import HelloWorld from "./HelloWorld";

const container = document.getElementById("root");
if (container) {
      const root = createRoot(container);
      root.render(<HelloWorld />); 
}

