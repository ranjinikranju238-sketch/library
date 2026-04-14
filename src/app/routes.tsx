import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { Books } from "./pages/Books";
import { Members } from "./pages/Members";
import { IssueReturn } from "./pages/IssueReturn";
import { Fines } from "./pages/Fines";
import { Settings } from "./pages/Settings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "books", Component: Books },
      { path: "members", Component: Members },
      { path: "issue-return", Component: IssueReturn },
      { path: "fines", Component: Fines },
      { path: "settings", Component: Settings },
    ],
  },
]);
