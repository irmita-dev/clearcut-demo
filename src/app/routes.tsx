import type { RouteObject } from "react-router-dom";
import { RootLayout } from "./RootLayout";
import { HomePage } from "../pages/HomePage";
import { ProblemPage } from "../pages/ProblemPage";
import { TaskPage } from "../pages/TaskPage";
import { AiUsageLogsPage } from "../pages/AiUsageLogsPage";
import { HiringReportPage } from "../pages/HiringReportPage";
import { TryItPage } from "../pages/TryItPage";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "problem", element: <ProblemPage /> },
      { path: "task", element: <TaskPage /> },
      { path: "ai-usage-logs", element: <AiUsageLogsPage /> },
      { path: "hiring-report", element: <HiringReportPage /> },
      { path: "try-it", element: <TryItPage /> }
    ]
  }
];
