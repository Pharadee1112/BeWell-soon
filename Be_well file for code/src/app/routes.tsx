import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./components/Dashboard";
import { Activities } from "./components/Activities";
import { History } from "./components/History";
import { Settings } from "./components/Settings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "activities", Component: Activities },
      { path: "history", Component: History },
      { path: "settings", Component: Settings },
    ],
  },
]);
