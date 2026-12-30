import JobSearchFilter from "@/Components/Dashboard/jobsCard/JobSearchFilter";
import { getJobs } from "@/lib/api/jobs";

const JobsPage = async () => {
  const jobs = await getJobs();

  return (
    <section className="min-h-screen bg-black px-5 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-white">Find Your Dream Job</h1>
          <p className="mt-3 text-gray-400">
            Explore opportunities and find your next career.
          </p>
        </div>

        <JobSearchFilter jobs={jobs} />
      </div>
    </section>
  );
};

export default JobsPage;
