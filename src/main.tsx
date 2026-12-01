import { createRoot } from "react-dom/client";
import { App } from "./App";
import { ComingSoon } from "./ComingSoon";
import "./editorial.css";
import "./site.css";
import "./coming-soon.css";

const editorial = import.meta.env.MODE === "editorial";
createRoot(document.getElementById("root")!).render(editorial ? <App /> : <ComingSoon />);
