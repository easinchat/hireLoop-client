"use client";

import UpdateJobForm from "@/Components/Dashboard/UpdateJobForm";

const UpdateJobPage = () => {
  const job = {
    title: "Frontend Developer",
    companyName: "Tech Solutions Ltd",
    companyId: "company_123",
    category: "Engineering & Tech",
    jobType: "Full-time",
    isRemote: false,
    location: "Dhaka, Bangladesh",
    applicationDeadline: "2027-01-15",
    salary: {
      min: 500,
      max: 1500,
      currency: "USD",
    },
    responsibilities:
      "Develop modern web applications using React and Next.js.",
    requirements: "2+ years of experience with React and JavaScript.",
    benefits: "Health insurance and flexible working hours.",
  };

  const handleUpdate = (updatedJob) => {
    console.log(updatedJob);
  };

  return <UpdateJobForm job={job} onUpdate={handleUpdate} />;
};

export default UpdateJobPage;
