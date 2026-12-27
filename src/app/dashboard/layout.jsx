import { DashboardSideBar } from "@/Components/Dashboard/DashboardSideBar";
import React from "react";

const layout = ({ children }) => {
  return (
    <div className="flex min-h-screen">
      <DashboardSideBar />
      <div className="flex-1">{children}</div>
    </div>
  );
};

export default layout;
