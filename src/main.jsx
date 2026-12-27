import { hydrateRoot, createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { paths } from "./data/site";
const root = document.getElementById("root");
const path = location.pathname.replace(/\/index.html$|\/$/, "") || "/";
const app = <App path={paths.includes(path) ? path : "/404"} />;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
