"use client";

import { useMemo, useState } from "react";
import { Select, Label, ListBox } from "@heroui/react";

import JobCard from "./JobCard";

const JobSearchFilter = ({ jobs = [] }) => {
  const [search, setSearch] = useState("");
  const [jobType, setJobType] = useState("all");
  const [category, setCategory] = useState("all");
  const [remote, setRemote] = useState("all");

  const jobTypes = ["Full-time", "Part-time", "Contract", "Internship"];

  const categories = [
    "Engineering & Tech",
    "Design",
    "Marketing",
    "Business",
    "Finance",
    "Education",
    "Healthcare",
  ];

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch = job.title
        ?.toLowerCase()
        .includes(search.toLowerCase().trim());

      const matchesJobType = jobType === "all" || job.jobType === jobType;

      const matchesCategory = category === "all" || job.category === category;

      const matchesRemote =
        remote === "all" ||
        (remote === "remote" && job.isRemote === true) ||
        (remote === "onsite" && job.isRemote === false);

      return (
        matchesSearch &&
        matchesJobType &&
        matchesCategory &&
        matchesRemote &&
        job.status === "active"
      );
    });
  }, [jobs, search, jobType, category, remote]);

  const clearFilters = () => {
    setSearch("");
    setJobType("all");
    setCategory("all");
    setRemote("all");
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="grid grid-cols-1 items-end gap-4 rounded-xl border border-white/10 bg-[#111111] p-5 sm:grid-cols-2 lg:grid-cols-4">
        {/* Search */}
        <div className="flex min-w-0 flex-col">
          <Label className="mb-2 text-sm text-gray-300">Search Job</Label>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search job title..."
            className="h-11 w-full rounded-lg border border-white/10 bg-[#1b1b1b] px-4 text-sm text-white outline-none placeholder:text-gray-500 focus:border-purple-500"
          />
        </div>

        {/* Job Type */}
        <Select value={jobType} onChange={setJobType}>
          <Label className="mb-2 text-sm text-gray-300">Job Type</Label>

          <Select.Trigger className="h-11 w-full border border-white/10 bg-[#1b1b1b] text-white">
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>

          <Select.Popover>
            <ListBox>
              <ListBox.Item id="all" textValue="All Types">
                All Types
                <ListBox.ItemIndicator />
              </ListBox.Item>

              {jobTypes.map((type) => (
                <ListBox.Item key={type} id={type} textValue={type}>
                  {type}
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              ))}
            </ListBox>
          </Select.Popover>
        </Select>

        {/* Category */}
        <Select value={category} onChange={setCategory}>
          <Label className="mb-2 text-sm text-gray-300">Category</Label>

          <Select.Trigger className="h-11 w-full border border-white/10 bg-[#1b1b1b] text-white">
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>

          <Select.Popover>
            <ListBox>
              <ListBox.Item id="all" textValue="All Categories">
                All Categories
                <ListBox.ItemIndicator />
              </ListBox.Item>

              {categories.map((item) => (
                <ListBox.Item key={item} id={item} textValue={item}>
                  {item}
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              ))}
            </ListBox>
          </Select.Popover>
        </Select>

        {/* Workplace */}
        <Select value={remote} onChange={setRemote}>
          <Label className="mb-2 text-sm text-gray-300">Workplace</Label>

          <Select.Trigger className="h-11 w-full border border-white/10 bg-[#1b1b1b] text-white">
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>

          <Select.Popover>
            <ListBox>
              <ListBox.Item id="all" textValue="All Workplaces">
                All Workplaces
                <ListBox.ItemIndicator />
              </ListBox.Item>

              <ListBox.Item id="remote" textValue="Remote">
                Remote
                <ListBox.ItemIndicator />
              </ListBox.Item>

              <ListBox.Item id="onsite" textValue="On-site">
                On-site
                <ListBox.ItemIndicator />
              </ListBox.Item>
            </ListBox>
          </Select.Popover>
        </Select>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-gray-400">
          Showing{" "}
          <span className="font-semibold text-purple-400">
            {filteredJobs.length}
          </span>{" "}
          jobs
        </p>

        <button
          type="button"
          onClick={clearFilters}
          className="rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-300 transition hover:border-purple-500 hover:text-white"
        >
          Clear Filters
        </button>
      </div>

      {/* Job Cards */}
      {filteredJobs.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredJobs.map((job) => {
            const id = typeof job._id === "object" ? job._id?.$oid : job._id;

            return <JobCard key={id} job={job} />;
          })}
        </div>
      ) : (
        <div className="rounded-xl border border-white/10 bg-[#111111] py-16 text-center">
          <h3 className="text-xl font-semibold text-white">No Jobs Found</h3>

          <p className="mt-2 text-sm text-gray-400">
            Try changing your search or filters.
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-purple-700"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default JobSearchFilter;
