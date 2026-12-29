import Link from "next/link";

import { getCompanyJobs } from "@/lib/api/jobs";
import { getLoggedInRecruiterCompany } from "@/lib/api/companies";

import { Table, Chip, Button, Tooltip } from "@heroui/react";
import { Eye, Edit2, Trash2, Plus } from "lucide-react";

const RecruiterJobs = async () => {
  const company = await getLoggedInRecruiterCompany();

  if (!company) {
    return (
      <div className="mx-auto max-w-7xl p-6">
        <div className="rounded-xl border border-gray-800 bg-gray-900 p-8 text-center">
          <h2 className="text-xl font-semibold text-white">No Company Found</h2>

          <p className="mt-2 text-gray-400">
            Create your company profile before managing jobs.
          </p>

          <Link
            href="/dashboard/recruiter/company"
            className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-2 text-white"
          >
            Create Company
          </Link>
        </div>
      </div>
    );
  }

  const jobsData = await getCompanyJobs(company._id);
  const jobs = Array.isArray(jobsData) ? jobsData : [];

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "active":
        return "success";
      case "inactive":
        return "danger";
      case "pending":
        return "warning";
      default:
        return "default";
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Manage All Jobs</h1>

          <p className="mt-1 text-sm text-gray-400">
            View and manage your current job postings.
          </p>
        </div>

        <Link
          href="/dashboard/recruiter/jobs/new"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          Post a Job
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900">
        <Table aria-label="Company jobs management table">
          <Table.ResizableContainer>
            <Table.Content className="min-w-[800px]">
              <Table.Header>
                <Table.Column
                  isRowHeader
                  defaultWidth="2fr"
                  id="jobTitle"
                  minWidth={200}
                >
                  Job Title
                  <Table.ColumnResizer />
                </Table.Column>

                <Table.Column
                  defaultWidth="1.2fr"
                  id="typeCategory"
                  minWidth={150}
                >
                  Type / Category
                  <Table.ColumnResizer />
                </Table.Column>

                <Table.Column defaultWidth="1fr" id="location" minWidth={120}>
                  Location
                  <Table.ColumnResizer />
                </Table.Column>

                <Table.Column defaultWidth="1fr" id="status" minWidth={100}>
                  Status
                  <Table.ColumnResizer />
                </Table.Column>

                <Table.Column defaultWidth="1.2fr" id="actions" minWidth={150}>
                  Actions
                </Table.Column>
              </Table.Header>

              <Table.Body emptyContent="No jobs found for this company.">
                {jobs.map((job) => (
                  <Table.Row key={job._id?.$oid || job._id}>
                    <Table.Cell>
                      <span className="font-medium text-white">
                        {job.title || job.jobTitle || "Untitled Job"}
                      </span>
                    </Table.Cell>

                    <Table.Cell>
                      <div className="flex flex-col gap-1">
                        <span className="text-sm text-gray-200">
                          {job.jobType || "Not specified"}
                        </span>

                        <span className="text-xs text-gray-400">
                          {job.category || job.jobCategory || "Not specified"}
                        </span>
                      </div>
                    </Table.Cell>

                    <Table.Cell>
                      <span className="text-sm text-gray-300">
                        {job.isRemote
                          ? "Remote"
                          : job.location || "Not specified"}
                      </span>
                    </Table.Cell>

                    <Table.Cell>
                      <Chip
                        color={getStatusColor(job.status)}
                        size="sm"
                        variant="soft"
                        className="capitalize"
                      >
                        {job.status || "Unknown"}
                      </Chip>
                    </Table.Cell>

                    <Table.Cell>
                      <div className="flex items-center gap-2">
                        <Tooltip content="View Job">
                          <Button
                            isIconOnly
                            size="sm"
                            variant="light"
                            aria-label="View job"
                          >
                            <Eye className="h-4 w-4 text-gray-400" />
                          </Button>
                        </Tooltip>

                        <Tooltip content="Edit Job">
                          <Button
                            isIconOnly
                            size="sm"
                            variant="light"
                            aria-label="Edit job"
                          >
                            <Edit2 className="h-4 w-4 text-gray-400" />
                          </Button>
                        </Tooltip>

                        <Tooltip content="Delete Job">
                          <Button
                            isIconOnly
                            size="sm"
                            variant="light"
                            color="danger"
                            aria-label="Delete job"
                          >
                            <Trash2 className="h-4 w-4 text-danger" />
                          </Button>
                        </Tooltip>
                      </div>
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Content>
          </Table.ResizableContainer>
        </Table>
      </div>

      <p className="text-sm text-gray-400">
        Total Jobs:{" "}
        <span className="font-semibold text-white">{jobs.length}</span>
      </p>
    </div>
  );
};

export default RecruiterJobs;
