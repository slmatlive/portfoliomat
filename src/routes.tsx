import { createBrowserRouter, Outlet, ScrollRestoration } from "react-router";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ProjectPage from "./pages/ProjectPage";

function PortfolioLayout() {
  return (
    <>
      <Outlet />
      <ScrollRestoration />
    </>
  );
}

export const router = createBrowserRouter([
  {
    Component: PortfolioLayout,
    children: [
      { path: "/", Component: HomePage },
      { path: "/projetos/portfolio-pessoal", Component: ProjectPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
