import { getRecruiterCompany } from "@/lib/api/companies";
import { getCompanyJobs } from "@/lib/api/jobs";

const RecruiterJobs = async () => {
  const company = await getRecruiterCompany();
  console.log("server jobs for the company", company._id);
  const companyId = company._id;
  const jobs = await getCompanyJobs(companyId);

  return (
    <div className="min-h-screen bg-gray-950 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white">
            Recruiter / Company Manage All Jobs
          </h2>
          <p className="text-gray-400 mt-2">
            Manage and monitor all your posted jobs.
          </p>
        </div>

        {/* Jobs Table */}
        <div className="overflow-x-auto rounded-xl border border-gray-800 bg-gray-900">
          <table className="w-full text-left text-sm text-gray-300">
            <thead className="bg-gray-800 text-gray-200 uppercase text-xs">
              <tr>
                <th className="px-6 py-4">#</th>
                <th className="px-6 py-4">Job Title</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">Job Type</th>
                <th className="px-6 py-4">Salary</th>
                <th className="px-6 py-4">Deadline</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-800">
              {jobs?.length > 0 ? (
                jobs.map((job, index) => (
                  <tr key={job._id} className="hover:bg-gray-800/60 transition">
                    <td className="px-6 py-4">{index + 1}</td>

                    <td className="px-6 py-4 font-semibold text-white">
                      {job.title}
                    </td>

                    <td className="px-6 py-4">{job.category}</td>

                    <td className="px-6 py-4">
                      {job.isRemote ? "Remote" : job.location}
                    </td>

                    <td className="px-6 py-4">{job.jobType}</td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      {job.salary?.min} - {job.salary?.max}{" "}
                      {job.salary?.currency}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      {job.applicationDeadline}
                    </td>

                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400">
                        {job.status}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20">
                          Edit
                        </button>

                        <button className="px-3 py-1 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" className="text-center py-10 text-gray-400">
                    No jobs found!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="text-sm text-gray-400">Total Jobs: {jobs?.length || 0}</p>
      </div>
    </div>
  );
};

export default RecruiterJobs;
