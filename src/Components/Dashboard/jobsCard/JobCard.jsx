import Link from "next/link";
import { Card } from "@heroui/react";

import { Briefcase, MapPin, CircleDollar } from "@gravity-ui/icons";

const formatSalary = (salary) => {
  if (!salary?.min || !salary?.max) return "Negotiable";

  const formatter = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  });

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

const JobCard = ({ job }) => {
  const jobId = typeof job._id === "object" ? job._id?.$oid : job._id;

  return (
    <Card
      variant="default"
      className="h-full border border-white/10 bg-[#111111] text-white transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:bg-[#171717]"
    >
      <Card.Header className="gap-3 px-5 pt-5">
        <div className="flex w-full items-start justify-between gap-3">
          <div className="min-w-0">
            <Card.Title className="text-lg font-semibold text-white">
              {job.title}
            </Card.Title>

            <Card.Description className="mt-1 text-xs text-gray-400">
              {job.category}
            </Card.Description>
          </div>

          <span
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
              job.isRemote
                ? "bg-green-500/10 text-green-400"
                : "bg-blue-500/10 text-blue-400"
            }`}
          >
            {job.isRemote ? "Remote" : "On-site"}
          </span>
        </div>
      </Card.Header>

      <Card.Content className="flex flex-1 flex-col gap-4 px-5 py-4">
        <p className="line-clamp-2 text-sm leading-6 text-gray-400">
          {job.responsibilities}
        </p>

        {/* Job information */}
        <div className="flex flex-wrap gap-x-4 gap-y-3">
          <div className="flex items-center gap-2 text-xs text-gray-300">
            <Briefcase className="size-4 text-purple-400" />
            <span>{job.jobType}</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-300">
            <MapPin className="size-4 text-purple-400" />
            <span>{job.isRemote ? "Anywhere" : job.location}</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-300">
            <CircleDollar className="size-4 text-purple-400" />
            <span>{formatSalary(job.salary)}</span>
          </div>
        </div>

        {/* Application deadline */}
        <div className="mt-auto border-t border-white/10 pt-3">
          <p className="text-xs text-gray-500">Application deadline</p>

          <p className="mt-1 text-sm font-medium text-gray-300">
            {formatDate(job.applicationDeadline)}
          </p>
        </div>
      </Card.Content>

      <Card.Footer className="px-5 pb-5 pt-0">
        <Link
          href={`/jobs/${jobId}`}
          className="group flex w-full items-center justify-between rounded-lg bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-purple-500 hover:text-white"
        >
          <span>Apply Now</span>

          <span className="text-lg transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>
      </Card.Footer>
    </Card>
  );
};

export default JobCard;
