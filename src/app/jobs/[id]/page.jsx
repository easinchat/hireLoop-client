import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Briefcase,
  MapPin,
  CircleDollar,
  Calendar,
  CheckCircle,
  Building2,
  ArrowLeft,
} from "@gravity-ui/icons";

import { getJobById } from "@/lib/api/jobs";

const formatSalary = (salary) => {
  if (!salary?.min || !salary?.max) return "Negotiable";

  const formatter = new Intl.NumberFormat("en-US");

  return `${formatter.format(salary.min)} - ${formatter.format(
    salary.max,
  )} ${salary.currency || "USD"}`;
};

const formatDate = (date) => {
  if (!date) return "Not specified";

  return new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const DetailsPage = async ({ params }) => {
  const { id } = await params;

  const job = await getJobById(id);

  if (!job) {
    notFound();
  }

  return (
    <section className="min-h-screen bg-black px-5 py-12 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Back Navigation */}
        <Link
          href="/jobs"
          className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-purple-400"
        >
          <ArrowLeft className="size-4" />
          Back to Jobs
        </Link>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-8 lg:col-span-2">
            {/* Job Header */}
            <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-purple-400">
                    {job.category}
                  </p>

                  <h1 className="mt-3 text-3xl font-bold md:text-4xl">
                    {job.title}
                  </h1>

                  <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-2">
                      <MapPin className="size-4 text-purple-400" />
                      {job.isRemote ? "Anywhere" : job.location}
                    </span>

                    <span className="flex items-center gap-2">
                      <Briefcase className="size-4 text-purple-400" />
                      {job.jobType}
                    </span>
                  </div>
                </div>

                <span
                  className={`rounded-full px-4 py-2 text-xs font-medium ${
                    job.isRemote
                      ? "bg-green-500/10 text-green-400"
                      : "bg-blue-500/10 text-blue-400"
                  }`}
                >
                  {job.isRemote ? "Remote" : "On-site"}
                </span>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <div className="flex items-center gap-2 text-gray-400">
                  <CircleDollar className="size-5 text-purple-400" />
                  <span className="text-sm">Salary Range</span>
                </div>

                <p className="mt-2 text-2xl font-bold text-white">
                  {formatSalary(job.salary)}
                </p>
              </div>
            </div>

            {/* Responsibilities */}
            <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 md:p-8">
              <h2 className="text-xl font-bold">Job Responsibilities</h2>

              <p className="mt-4 whitespace-pre-line text-sm leading-7 text-gray-400">
                {job.responsibilities || "Not specified"}
              </p>
            </div>

            {/* Requirements */}
            <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 md:p-8">
              <h2 className="text-xl font-bold">Requirements</h2>

              <p className="mt-4 whitespace-pre-line text-sm leading-7 text-gray-400">
                {job.requirements || "Not specified"}
              </p>
            </div>

            {/* Benefits */}
            <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 md:p-8">
              <h2 className="text-xl font-bold">Benefits</h2>

              <p className="mt-4 whitespace-pre-line text-sm leading-7 text-gray-400">
                {job.benefits || "Not specified"}
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Application Card */}
            <div className="sticky top-8 rounded-2xl border border-white/10 bg-[#111111] p-6">
              <h2 className="text-xl font-bold">Apply for this Job</h2>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                Interested in this position? Submit your application and take
                the next step in your career.
              </p>

              <Link
                href={`/jobs/${id}/apply`}
                className="mt-6 flex w-full items-center justify-center rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-700"
              >
                Apply Now →
              </Link>

              <div className="mt-6 border-t border-white/10 pt-5">
                <h3 className="mb-4 font-semibold">Job Overview</h3>

                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <Calendar className="mt-1 size-4 text-purple-400" />
                    <div>
                      <p className="text-xs text-gray-500">
                        Application Deadline
                      </p>
                      <p className="mt-1 text-sm text-gray-300">
                        {formatDate(job.applicationDeadline)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Briefcase className="mt-1 size-4 text-purple-400" />
                    <div>
                      <p className="text-xs text-gray-500">Employment Type</p>
                      <p className="mt-1 text-sm text-gray-300">
                        {job.jobType}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 size-4 text-purple-400" />
                    <div>
                      <p className="text-xs text-gray-500">Location</p>
                      <p className="mt-1 text-sm text-gray-300">
                        {job.isRemote ? "Remote" : job.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CircleDollar className="mt-1 size-4 text-purple-400" />
                    <div>
                      <p className="text-xs text-gray-500">Salary</p>
                      <p className="mt-1 text-sm text-gray-300">
                        {formatSalary(job.salary)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default DetailsPage;
