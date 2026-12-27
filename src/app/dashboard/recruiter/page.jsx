"use client";

import StatsCards from "@/Components/Dashboard/DBStatesCards";
import { useSession } from "@/lib/auth-client";
import { CircleCheck, FileText, Persons, Thunderbolt } from "@gravity-ui/icons";

const RecruiterDashboardPage = () => {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return <div>Loading...</div>;
  }

  const user = session?.user;

  const stats = [
    {
      title: "Total Job Posts",
      value: 48,
      icon: FileText,
    },
    {
      title: "Total Applicants",
      value: "1,284",
      icon: Persons,
    },
    {
      title: "Active Jobs",
      value: "18",
      icon: Thunderbolt,
    },
    {
      title: "Jobs Closed",
      value: 32,
      icon: CircleCheck,
    },
  ];

  return (
    <div className="space-y-6">
      <h2 className="p-4 text-4xl font-semibold text-white">
        Welcome back, {user?.name}
      </h2>
      <div className="space-y-6">
        <StatsCards stats={stats} />
      </div>
    </div>
  );
};

export default RecruiterDashboardPage;
