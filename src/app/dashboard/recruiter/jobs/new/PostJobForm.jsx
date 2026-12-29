"use client";

import { useState } from "react";
import {
  Button,
  TextField,
  Label,
  Input,
  TextArea,
  Select,
  ListBox,
  Form,
  toast,
} from "@heroui/react";

import { Briefcase, MapPin, FileText } from "@gravity-ui/icons";
import { createJob } from "@/lib/actions/jobs";
import { useRouter } from "next/navigation";

const jobCategories = [
  "Engineering & Tech",
  "Design",
  "Marketing",
  "Business",
  "Finance",
  "Education",
  "Healthcare",
];

const jobTypes = ["Full-time", "Part-time", "Contract", "Internship"];
const currencies = ["USD", "BDT", "EUR", "GBP"];

const PostJobForm = ({ company }) => {
  const router = useRouter();

  const [isRemote, setIsRemote] = useState(false);
  const [jobType, setJobType] = useState("Full-time");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    const newJob = {
      ...data,
      companyId: company._id,
      isRemote,
      jobType,
      companyName: company.companyName,
      companyName: company.logo,
      status: "active",
      location: isRemote ? "" : data.location,
      salary: {
        min: Number(data.minSalary),
        max: Number(data.maxSalary),
        currency: data.currency,
      },
    };

    delete newJob.minSalary;
    delete newJob.maxSalary;
    delete newJob.currency;

    try {
      const res = await createJob(newJob);

      console.log(res, "response data");

      if (res.acknowledged) {
        toast.success("Job posted successfully!");
        form.reset();
        setIsRemote(false);
        setJobType("Full-time");
        router.push("/dashboard/recruiter");
      } else {
        toast.error("Something went wrong!");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to post job!");
    }
  };

  const cardStyle =
    "bg-gray-900 border border-gray-800 rounded-2xl p-5 md:p-6 shadow-lg shadow-black/20";

  const inputStyle = "w-full";

  return (
    <div className="min-h-screen bg-gray-950 p-4 md:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-7">
        {/* Header */}
        <div>
          <p className="text-xs font-medium text-indigo-400 mb-2">
            Dashboard / Recruiter / Create Job
          </p>

          <h1 className="text-2xl md:text-3xl font-bold text-white">
            Post A New Job
          </h1>

          <p className="text-sm text-gray-400 mt-2">
            Create your job post and find the right candidates.
          </p>
        </div>

        <Form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
            {/* SECTION 1 */}
            <section className={`${cardStyle} space-y-5`}>
              <div className="flex items-center gap-3 pb-4 border-b border-gray-800">
                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                  <Briefcase className="w-5 h-5" />
                </div>

                <div>
                  <h2 className="font-bold text-white">Basic Information</h2>
                  <p className="text-xs text-gray-400 mt-1">
                    Job title and employment details
                  </p>
                </div>
              </div>

              <TextField name="title" isRequired className={inputStyle}>
                <Label className="text-gray-300">Job Title</Label>
                <Input
                  placeholder="e.g. Frontend Developer"
                  required
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                />
              </TextField>

              <TextField name="companyName" isRequired className={inputStyle}>
                <Label className="text-gray-300">Company Name</Label>
                <Input
                  placeholder="Enter company name"
                  required
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                />
              </TextField>

              <Select name="category" defaultSelectedKey="Engineering & Tech">
                <Label className="text-gray-300">Job Category</Label>

                <Select.Trigger className="bg-gray-800 border-gray-700 text-white">
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>

                <Select.Popover className="bg-gray-900 border border-gray-700">
                  <ListBox>
                    {jobCategories.map((category) => (
                      <ListBox.Item
                        key={category}
                        id={category}
                        textValue={category}
                        className="text-gray-200"
                      >
                        {category}
                        <ListBox.ItemIndicator />
                      </ListBox.Item>
                    ))}
                  </ListBox>
                </Select.Popover>
              </Select>

              <div className="space-y-3">
                <Label className="text-gray-300">Job Type</Label>

                <div className="grid grid-cols-2 gap-2">
                  {jobTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setJobType(type)}
                      className={`rounded-xl border py-3 px-2 text-sm font-medium transition-all ${
                        jobType === type
                          ? "border-indigo-500 bg-indigo-500/15 text-indigo-400"
                          : "border-gray-700 bg-gray-800 text-gray-400 hover:border-indigo-500 hover:text-white"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* SECTION 2 */}
            <section className={`${cardStyle} space-y-5`}>
              <div className="flex items-center gap-3 pb-4 border-b border-gray-800">
                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                  <MapPin className="w-5 h-5" />
                </div>

                <div>
                  <h2 className="font-bold text-white">
                    Location & Compensation
                  </h2>
                  <p className="text-xs text-gray-400 mt-1">
                    Salary, location and application timeline
                  </p>
                </div>
              </div>

              {/* Remote */}
              <label className="flex items-center justify-between gap-3 p-4 rounded-xl border border-gray-700 bg-gray-800 cursor-pointer hover:border-indigo-500 transition">
                <div>
                  <p className="text-sm font-semibold text-gray-200">
                    Remote Position
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Allow applicants to work from anywhere.
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={isRemote}
                  onChange={(e) => setIsRemote(e.target.checked)}
                  className="w-5 h-5 accent-indigo-500 cursor-pointer"
                />
              </label>

              {!isRemote && (
                <TextField name="location" isRequired className={inputStyle}>
                  <Label className="text-gray-300">Job Location</Label>
                  <Input
                    placeholder="City, Country"
                    required
                    className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                  />
                </TextField>
              )}

              <TextField name="applicationDeadline" isRequired>
                <Label className="text-gray-300">Application Deadline</Label>
                <Input
                  type="date"
                  required
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </TextField>

              {/* Salary */}
              <div className="space-y-3">
                <Label className="text-gray-300">Salary Range</Label>

                <div className="grid grid-cols-2 gap-3">
                  <TextField name="minSalary">
                    <Label className="text-gray-300">Minimum Salary</Label>
                    <Input
                      type="number"
                      min="0"
                      placeholder="500"
                      className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                    />
                  </TextField>

                  <TextField name="maxSalary">
                    <Label className="text-gray-300">Maximum Salary</Label>
                    <Input
                      type="number"
                      min="0"
                      placeholder="1500"
                      className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                    />
                  </TextField>
                </div>

                <Select name="currency" defaultSelectedKey="USD">
                  <Label className="text-gray-300">Currency</Label>

                  <Select.Trigger className="bg-gray-800 border-gray-700 text-white">
                    <Select.Value />
                    <Select.Indicator />
                  </Select.Trigger>

                  <Select.Popover className="bg-gray-900 border border-gray-700">
                    <ListBox>
                      {currencies.map((currency) => (
                        <ListBox.Item
                          key={currency}
                          id={currency}
                          textValue={currency}
                          className="text-gray-200"
                        >
                          {currency}
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                      ))}
                    </ListBox>
                  </Select.Popover>
                </Select>
              </div>
            </section>
          </div>

          {/* SECTION 3 */}
          <section className={`${cardStyle} space-y-5`}>
            <div className="flex items-center gap-3 pb-4 border-b border-gray-800">
              <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                <FileText className="w-5 h-5" />
              </div>

              <div>
                <h2 className="font-bold text-white">
                  Responsibilities & Requirements
                </h2>
                <p className="text-xs text-gray-400 mt-1">
                  Describe the position and required qualifications
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <TextField name="responsibilities" isRequired>
                <Label className="text-gray-300">Key Responsibilities</Label>
                <TextArea
                  rows={6}
                  placeholder="Describe job responsibilities..."
                  required
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                />
              </TextField>

              <TextField name="requirements" isRequired>
                <Label className="text-gray-300">
                  Qualifications & Requirements
                </Label>
                <TextArea
                  rows={6}
                  placeholder="Describe required skills and qualifications..."
                  required
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                />
              </TextField>
            </div>

            <TextField name="benefits">
              <Label className="text-gray-300">Benefits (Optional)</Label>
              <TextArea
                rows={3}
                placeholder="Mention additional benefits..."
                className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
              />
            </TextField>
          </section>

          {/* Footer */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-800 pt-5">
            <p className="text-xs text-gray-400">
              Please review all information before posting.
            </p>

            <Button
              type="submit"
              className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 shadow-md shadow-indigo-950/40"
            >
              Post Job →
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default PostJobForm;
