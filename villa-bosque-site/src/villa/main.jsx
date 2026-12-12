import React from "react";
import { createRoot } from "react-dom/client";
import Logic, { template, defaultProps } from "./VillaBosque.jsx";
import { createPage } from "./dc-runtime.jsx";
import "./villa.css";

const VillaBosque = createPage(Logic, template, defaultProps);

// Sem <StrictMode>: as animações manipulam o DOM direto e não devem montar duas vezes.
createRoot(document.getElementById("dc-root")).render(<VillaBosque />);
