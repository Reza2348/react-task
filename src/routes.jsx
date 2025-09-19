import { createBrowserRouter } from "react-router";
import MainLayout from "./components/layouts/MainLayout";
import Home from "./components/pages/Home";
import About from "./components/pages/About";
import Countries from "./components/pages/Countries";
import Card from "./components/pages/Card";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "countries", element: <Countries /> },
      {
        path: "/countries/:code",
        element: <Card />,
      },
      { path: "about", element: <About /> },
    ],
  },
]);
