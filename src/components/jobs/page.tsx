
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  MapPin,
  BriefcaseBusiness,
  Clock,
  Search,
  SlidersHorizontal,
} from "lucide-react";

import { jobs } from "@/data/jobs";

export default function JobsPage() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [employmentType, setEmploymentType] = useState("All");
  const [category, setCategory] = useState("All");

  // Filter jobs based on user input
  const filteredJobs = jobs.filter((job) => {
    const searchMatch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());

    const locationMatch = job.location
      .toLowerCase()
      .includes(location.toLowerCase());

    const typeMatch =
      employmentType === "All" || job.type === employmentType;

    const categoryMatch =
      category === "All" || job.category === category;

    return searchMatch && locationMatch && typeMatch && categoryMatch;
  });

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <section className="bg-blue-600 px-6 py-16 text-white">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-3xl font-bold md:text-4xl">
            Find Your Next Job
          </h1>

          <p className="mt-3 text-blue-100">
            Explore opportunities and find the right career for you.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-12">
        {/* Search and Filters */}
        <section className="rounded-xl border bg-white p-6 shadow-sm">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Search Input */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Job Title or Company
              </label>

              <div className="flex items-center rounded-lg border px-3">
                <Search className="h-5 w-5 text-gray-400" />

                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search jobs or companies..."
                  className="w-full p-3 outline-none"
                />
              </div>
            </div>

            {/* Location Input */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Location
              </label>

              <div className="flex items-center rounded-lg border px-3">
                <MapPin className="h-5 w-5 text-gray-400" />

                <input
                  type="text"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  placeholder="Search by city..."
                  className="w-full p-3 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Dropdown Filters */}
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Employment Type
              </label>

              <select
                value={employmentType}
                onChange={(event) => setEmploymentType(event.target.value)}
                className="w-full rounded-lg border bg-white p-3"
              >
                <option value="All">All Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Contract">Contract</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Category
              </label>

              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full rounded-lg border bg-white p-3"
              >
                <option value="All">All Categories</option>
                <option value="Technology">Technology</option>
                <option value="Design">Design</option>
                <option value="Finance & Banking">Finance & Banking</option>
                <option value="Marketing">Marketing</option>
              </select>
            </div>
          </div>

          {/* Clear Filters */}
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setLocation("");
              setEmploymentType("All");
              setCategory("All");
            }}
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Clear Filters
          </button>
        </section>

        {/* Results Heading */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-gray-900">
            Available Jobs
          </h2>

          <p className="text-sm text-gray-500">
            {filteredJobs.length} jobs found
          </p>
        </div>

        {/* Job Cards */}
        <div className="mt-6 grid grid-cols-1 gap-6">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <article
                key={job.id}
                className="rounded-xl border bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="flex flex-col justify-between gap-5 md:flex-row">
                  <div>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                      {job.category}
                    </span>

                    <h3 className="mt-4 text-xl font-bold text-gray-900">
                      {job.title}
                    </h3>

                    <p className="mt-2 font-medium text-gray-600">
                      {job.company}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-5 text-sm text-gray-500">
                      <span className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </span>

                      <span className="flex items-center gap-2">
                        <BriefcaseBusiness className="h-4 w-4" />
                        {job.type}
                      </span>

                      <span className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        {job.posted}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 md:items-end">
                    <p className="text-lg font-bold text-blue-600">
                      {job.salary}
                    </p>

                    <Link
                      href={`/jobs/${job.id}`}
                      className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                    >
                      View Job Details
                    </Link>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="rounded-xl border bg-white px-6 py-16 text-center">
              <Search className="mx-auto h-10 w-10 text-gray-400" />

              <h3 className="mt-4 text-xl font-bold text-gray-900">
                No Jobs Found
              </h3>

              <p className="mt-2 text-gray-500">
                Try changing your search or filters.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setLocation("");
                  setEmploymentType("All");
                  setCategory("All");
                }}
                className="mt-5 font-semibold text-blue-600 hover:text-blue-700"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
