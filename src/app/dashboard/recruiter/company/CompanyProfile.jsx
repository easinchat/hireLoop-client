"use client";

import { useState } from "react";

import {
  Form,
  Button,
  TextField,
  Label,
  Input,
  TextArea,
  Select,
  ListBox,
} from "@heroui/react";

import {
  BriefcaseFill,
  MapPin,
  FileText,
  CopyPicture,
} from "@gravity-ui/icons";

import { useSession } from "@/lib/auth-client";
import { createCompany } from "@/lib/actions/companies";
import { Toaster, toast } from "react-hot-toast";

const industries = [
  "Technology",
  "Software & IT Services",
  "Finance & Banking",
  "Healthcare",
  "Education",
  "Marketing & Advertising",
  "E-commerce",
  "Manufacturing",
  "Others",
];

const employeeRanges = [
  "1-10 employees",
  "11-50 employees",
  "51-200 employees",
  "201-500 employees",
  "501-1000 employees",
  "1000+ employees",
];

const initialFormData = {
  companyName: "",
  industry: "Technology",
  website: "",
  location: "",
  employeeCount: "1-10 employees",
  description: "",
};

const cardStyle =
  "rounded-2xl border border-gray-800 bg-gray-900/70 p-5 md:p-6";

const CompanyProfile = ({ recruiter, recruiterCompany }) => {
  const { data: session, isPending } = useSession();

  const user = session?.user;

  // Company information
  const [company, setCompany] = useState(recruiterCompany);

  // Form information
  const [formData, setFormData] = useState(initialFormData);

  // Logo preview
  const [logoPreview, setLogoPreview] = useState("");

  // Edit mode
  const [isEditing, setIsEditing] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle industry selection
  const handleIndustryChange = (value) => {
    if (!value) return;

    setFormData({
      ...formData,
      industry: String(value),
    });
  };

  // Handle employee selection
  const handleEmployeeChange = (value) => {
    if (!value) return;

    setFormData({
      ...formData,
      employeeCount: String(value),
    });
  };

  // Handle logo selection
  const handleLogoChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!["image/png", "image/jpeg"].includes(file.type)) {
      toast.error("Only PNG and JPG images are allowed");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB");
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setLogoPreview(previewUrl);
  };

  // Submit company form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const companyData = {
      companyName: formData.companyName,
      industry: formData.industry,
      website: formData.website,
      location: formData.location,
      employeeCount: formData.employeeCount,
      description: formData.description,
      logo: logoPreview || company?.logo || "",
      recruiterEmail: user?.email,
      status: company?.status || "Pending",
      /////
      recruiterId: recruiter.id,
    };

    try {
      const res = await createCompany(companyData);

      console.log(res);

      if (res?.acknowledged) {
        toast.success(
          company
            ? "Company profile updated!"
            : "Company registered successfully!",
        );

        // Save company data in state
        setCompany(companyData);

        // Close form
        setIsEditing(false);
      } else {
        toast.error("Company registration failed!");
      }
    } catch (error) {
      console.error("Company registration error:", error);
      toast.error("Something went wrong!");
    }
  };

  // Edit company profile
  const handleEdit = () => {
    if (!company) return;

    setFormData({
      companyName: company.companyName || "",
      industry: company.industry || "Technology",
      website: company.website || "",
      location: company.location || "",
      employeeCount: company.employeeCount || "1-10 employees",
      description: company.description || "",
    });

    setLogoPreview(company.logo || "");

    setIsEditing(true);
  };

  // Cancel editing
  const handleCancel = () => {
    if (company) {
      setFormData({
        companyName: company.companyName || "",
        industry: company.industry || "Technology",
        website: company.website || "",
        location: company.location || "",
        employeeCount: company.employeeCount || "1-10 employees",
        description: company.description || "",
      });

      setLogoPreview(company.logo || "");
    }

    setIsEditing(false);
  };

  // Loading
  if (isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-gray-400">
        Loading...
      </div>
    );
  }

  // Login check
  if (!user) {
    return (
      <div className="py-20 text-center text-gray-400">Please login first.</div>
    );
  }

  return (
    <div className="min-h-screen bg-[#111111] px-4 py-8 text-white md:px-8">
      <Toaster position="top-right" />

      <div className="mx-auto max-w-6xl space-y-8">
        {/* PAGE HEADER */}
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">Company Profile</h1>

          <p className="mt-2 text-sm text-gray-400">
            Manage your company information.
          </p>
        </div>

        {/* NO COMPANY REGISTERED */}
        {!company && !isEditing ? (
          <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-gray-800 bg-black/40 px-6 text-center">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-gray-800 bg-gray-900">
              <BriefcaseFill className="h-5 w-5 text-gray-400" />
            </div>

            <h2 className="text-lg font-bold text-white">
              No Company Registered Yet
            </h2>

            <p className="mt-2 max-w-md text-sm text-gray-400">
              To start creating structured job posts and tracking incoming
              pipelines, configure your workspace profile.
            </p>

            <Button
              type="button"
              onPress={() => setIsEditing(true)}
              className="mt-6 bg-white px-6 font-semibold text-black hover:bg-gray-200"
            >
              Register Company →
            </Button>
          </div>
        ) : company && !isEditing ? (
          /* SHOW COMPANY PROFILE */
          <div className="rounded-2xl border border-gray-800 bg-black/40 p-6 md:p-10">
            {/* COMPANY HEADER */}
            <div className="flex flex-col justify-between gap-5 border-b border-gray-800 pb-7 md:flex-row md:items-center">
              <div className="flex items-center gap-5">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-800">
                  {company.logo ? (
                    <img
                      src={company.logo}
                      alt="Company Logo"
                      className="h-full w-full object-contain p-2"
                    />
                  ) : (
                    <BriefcaseFill className="h-8 w-8 text-gray-400" />
                  )}
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-xl font-bold md:text-2xl">
                      {company.companyName}
                    </h2>

                    <span className="rounded-full bg-yellow-500/10 px-3 py-1 text-xs font-semibold text-yellow-400">
                      {company.status}
                    </span>
                  </div>

                  {company.website && (
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 block text-sm text-indigo-400 hover:text-indigo-300"
                    >
                      {company.website}
                    </a>
                  )}
                </div>
              </div>

              <Button
                type="button"
                onPress={handleEdit}
                className="bg-indigo-600 font-semibold text-white hover:bg-indigo-500"
              >
                Edit Profile
              </Button>
            </div>

            {/* COMPANY DETAILS */}
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
                <p className="text-xs font-semibold text-gray-500">
                  INDUSTRY CATEGORY
                </p>

                <h3 className="mt-3 font-semibold">{company.industry}</h3>
              </div>

              <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
                <p className="text-xs font-semibold text-gray-500">LOCATION</p>

                <h3 className="mt-3 font-semibold">{company.location}</h3>
              </div>

              <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
                <p className="text-xs font-semibold text-gray-500">
                  COMPANY SCALE
                </p>

                <h3 className="mt-3 font-semibold">{company.employeeCount}</h3>
              </div>
            </div>

            {/* COMPANY DESCRIPTION */}
            <div className="mt-8">
              <h3 className="mb-4 text-sm font-bold text-gray-400">
                ABOUT OUR VISION & CULTURE
              </h3>

              <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
                <p className="leading-7 text-gray-300">{company.description}</p>
              </div>
            </div>
          </div>
        ) : (
          /* COMPANY REGISTRATION FORM */
          <Form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
              {/* BASIC INFORMATION */}
              <section className={`${cardStyle} space-y-5`}>
                <div className="flex items-center gap-3 border-b border-gray-800 pb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                    <BriefcaseFill className="h-5 w-5" />
                  </div>

                  <div>
                    <h2 className="font-bold">Basic Information</h2>

                    <p className="mt-1 text-xs text-gray-400">
                      Company name and industry details
                    </p>
                  </div>
                </div>

                {/* COMPANY NAME */}
                <TextField isRequired className="w-full">
                  <Label className="text-gray-300">Company Name</Label>

                  <Input
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="e.g. Microsoft"
                    required
                    className="border-gray-700 bg-gray-800 text-white placeholder:text-gray-500"
                  />
                </TextField>

                {/* INDUSTRY */}
                <Select
                  selectedKey={formData.industry}
                  onSelectionChange={handleIndustryChange}
                >
                  <Label className="text-gray-300">Industry / Category</Label>

                  <Select.Trigger className="border-gray-700 bg-gray-800 text-white">
                    <Select.Value />
                    <Select.Indicator />
                  </Select.Trigger>

                  <Select.Popover className="border border-gray-700 bg-gray-900">
                    <ListBox>
                      {industries.map((industry) => (
                        <ListBox.Item
                          key={industry}
                          id={industry}
                          textValue={industry}
                          className="text-gray-200"
                        >
                          {industry}
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                      ))}
                    </ListBox>
                  </Select.Popover>
                </Select>

                {/* WEBSITE */}
                <TextField className="w-full">
                  <Label className="text-gray-300">Website URL</Label>

                  <Input
                    name="website"
                    type="url"
                    value={formData.website}
                    onChange={handleChange}
                    placeholder="https://www.company.com"
                    className="border-gray-700 bg-gray-800 text-white placeholder:text-gray-500"
                  />
                </TextField>

                {/* LOCATION */}
                <TextField isRequired className="w-full">
                  <Label className="text-gray-300">Location</Label>

                  <Input
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Dhaka, Bangladesh"
                    required
                    className="border-gray-700 bg-gray-800 text-white placeholder:text-gray-500"
                  />
                </TextField>
              </section>

              {/* COMPANY DETAILS */}
              <section className={`${cardStyle} space-y-5`}>
                <div className="flex items-center gap-3 border-b border-gray-800 pb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                    <MapPin className="h-5 w-5" />
                  </div>

                  <div>
                    <h2 className="font-bold">Company Details</h2>

                    <p className="mt-1 text-xs text-gray-400">
                      Employee range and company branding
                    </p>
                  </div>
                </div>

                {/* EMPLOYEE COUNT */}
                <Select
                  selectedKey={formData.employeeCount}
                  onSelectionChange={handleEmployeeChange}
                >
                  <Label className="text-gray-300">Employee Count Range</Label>

                  <Select.Trigger className="border-gray-700 bg-gray-800 text-white">
                    <Select.Value />
                    <Select.Indicator />
                  </Select.Trigger>

                  <Select.Popover className="border border-gray-700 bg-gray-900">
                    <ListBox>
                      {employeeRanges.map((range) => (
                        <ListBox.Item
                          key={range}
                          id={range}
                          textValue={range}
                          className="text-gray-200"
                        >
                          {range}
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                      ))}
                    </ListBox>
                  </Select.Popover>
                </Select>

                {/* COMPANY LOGO */}
                <div className="space-y-3">
                  <Label className="text-gray-300">Company Logo</Label>

                  <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-dashed border-gray-700 bg-gray-800 p-5 transition hover:border-indigo-500">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-700">
                      {logoPreview ? (
                        <img
                          src={logoPreview}
                          alt="Company Logo"
                          className="h-full w-full object-contain p-2"
                        />
                      ) : (
                        <CopyPicture className="h-7 w-7 text-gray-400" />
                      )}
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-white">
                        Upload image
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        PNG, JPG up to 5MB
                      </p>
                    </div>

                    <input
                      type="file"
                      accept="image/png,image/jpeg"
                      onChange={handleLogoChange}
                      className="hidden"
                    />
                  </label>
                </div>
              </section>
            </div>

            {/* ABOUT COMPANY */}
            <section className={`${cardStyle} w-full space-y-5`}>
              <div className="flex items-center gap-3 border-b border-gray-800 pb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                  <FileText className="h-5 w-5" />
                </div>

                <div>
                  <h2 className="font-bold">About Company</h2>

                  <p className="mt-1 text-xs text-gray-400">
                    Describe your company's mission and culture
                  </p>
                </div>
              </div>

              <TextField isRequired className="w-full">
                <Label className="text-gray-300">Brief Description</Label>

                <TextArea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={6}
                  required
                  placeholder="Tell us about your company's mission and culture..."
                  className="border-gray-700 bg-gray-800 text-white placeholder:text-gray-500"
                />
              </TextField>
            </section>

            {/* FORM FOOTER */}
            <div className="flex w-full flex-col items-center justify-between gap-4 border-t border-gray-800 pt-5 sm:flex-row">
              <p className="text-xs text-gray-400">
                Please review all company information before submitting.
              </p>

              <div className="flex w-full gap-3 sm:w-auto">
                {company && (
                  <Button
                    type="button"
                    onPress={handleCancel}
                    className="w-full border border-gray-700 text-white sm:w-auto"
                  >
                    Cancel
                  </Button>
                )}

                <Button
                  type="submit"
                  className="w-full bg-indigo-600 px-8 font-semibold text-white hover:bg-indigo-500 sm:w-auto"
                >
                  {company ? "Update Company" : "Register Company"}
                </Button>
              </div>
            </div>
          </Form>
        )}
      </div>
    </div>
  );
};

export default CompanyProfile;
