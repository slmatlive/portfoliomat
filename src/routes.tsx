import { createBrowserRouter } from "react-router";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ProjectPage from "./pages/ProjectPage";

export const router = createBrowserRouter([
  { path: "/", Component: HomePage },
  { path: "/projetos/portfolio-pessoal", Component: ProjectPage },
  { path: "*", Component: NotFoundPage },
]);
