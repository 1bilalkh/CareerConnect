"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { MapPin, BriefcaseBusiness, Search, Clock, X } from "lucide-react";

import { jobs } from "@/data/jobs";

export default function JobsPage() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const [employmentType, setEmploymentType] = useState("All");
  const [category, setCategory] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 10;

  const filteredJobs = jobs.filter((job) => {
    const searchMatch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());

    const locationMatch = job.location
      .toLowerCase()
      .includes(location.toLowerCase());

    const employmentMatch =
      employmentType === "All" || job.type === employmentType;

    const categoryMatch = category === "All" || job.category === category;

    return searchMatch && locationMatch && employmentMatch && categoryMatch;
  });

  const sortedJobs = [...filteredJobs].sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return b.id - a.id;

      case "oldest":
        return a.id - b.id;

      case "title-asc":
        return a.title.localeCompare(b.title);

      case "title-desc":
        return b.title.localeCompare(a.title);

      default:
        return 0;
    }
  });

  const categories = ["All", ...new Set(jobs.map((job) => job.category))];

  const employmentTypes = ["All", ...new Set(jobs.map((job) => job.type))];

  useEffect(() => {
    setCurrentPage(1);
  }, [search, location, employmentType, category, sortBy]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  const startIndex = (currentPage - 1) * jobsPerPage;

  const currentJobs = sortedJobs.slice(startIndex, startIndex + jobsPerPage);

  function clearFilters() {
    setSearch("");
    setLocation("");
    setEmploymentType("All");
    setCategory("All");
    setCurrentPage(1);
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <section className="bg-blue-600 px-6 py-16 text-center text-white">
        <h1 className="text-4xl font-bold md:text-5xl">Find Your Dream Job</h1>

        <p className="mt-4 text-blue-100">
          Explore opportunities and take the next step in your career.
        </p>
      </section>

      {/* Search Section */}
      <section className="mx-auto -mt-8 max-w-5xl px-6">
        <div className="flex flex-col gap-3 rounded-xl bg-white p-4 shadow-lg md:flex-row">
          {/* Job Search */}
          <div className="flex flex-1 items-center gap-3 rounded-lg border p-3">
            <Search className="h-5 w-5 shrink-0 text-gray-400" />

            <input
              type="text"
              placeholder="Job title or company"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full outline-none"
            />
          </div>

          {/* Employment Type Filter */}
          <select
            value={employmentType}
            onChange={(e) => setEmploymentType(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-2"
          >
            {employmentTypes.map((type) => (
              <option key={type} value={type}>
                {type === "All" ? "All Job Types" : type}
              </option>
            ))}
          </select>

          {/* Category Filter */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border p-3 text-gray-700 outline-none"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All Categories" : item}
              </option>
            ))}
          </select>

          {/* Location Search */}
          <div className="flex flex-1 items-center gap-3 rounded-lg border p-3">
            <MapPin className="h-5 w-5 shrink-0 text-gray-400" />

            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              setSearch(search.trim());
              setLocation(location.trim());
            }}
            className="rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Search Jobs
          </button>
        </div>
      </section>

      {/* Job Listings */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Available Jobs</h2>

            <p className="mt-2 text-gray-600">
              Showing {currentJobs.length} jobs on page {currentPage} of{" "}
            {totalPages} ({filteredJobs.length} matching jobs)
            </p>
          </div>

          {(search ||
            location ||
            employmentType !== "All" ||
            category !== "All") && (
            <button
              type="button"
              onClick={clearFilters}
              className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
            >
              <X className="h-4 w-4" />
              Clear Search
            </button>
          )}
          <div className="mb-6 flex items-center justify-end gap-3">
            <label
              htmlFor="sortJobs"
              className="text-sm font-medium text-gray-700"
            >
              Sort by:
            </label>

            <select
              id="sortJobs"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm outline-none focus:border-blue-500"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="title-asc">Job Title A-Z</option>
              <option value="title-desc">Job Title Z-A</option>
            </select>
          </div>
        </div>

        {/* Filtered Jobs */}
        {filteredJobs.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {currentJobs.map((job) => (
              <article
                key={job.id}
                className="rounded-xl border border-gray-200 bg-white p-6 transition hover:shadow-lg"
              >
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                  {job.category}
                </span>

                <h3 className="mt-4 text-xl font-bold text-gray-900">
                  {job.title}
                </h3>

                <p className="mt-2 font-medium text-gray-600">{job.company}</p>

                <div className="mt-5 flex flex-wrap gap-4 text-sm text-gray-500">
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

                <p className="mt-5 font-semibold text-gray-900">{job.salary}</p>

                <div className="mt-5 border-t border-gray-100 pt-5">
                  <Link
                    href={`/jobs/${job.id}`}
                    className="font-semibold text-blue-600 hover:text-blue-700"
                  >
                    View Job Details →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
            <Search className="mx-auto h-12 w-12 text-gray-300" />

            <h3 className="mt-4 text-xl font-bold text-gray-900">
              No Jobs Found
            </h3>

            <p className="mt-2 text-gray-500">
              Try another job title, company, or location.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Clear Search
            </button>
          </div>
        )}
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-3">
            <button
              onClick={() => setCurrentPage((page) => Math.max(page - 1, 1))}
              disabled={currentPage === 1}
              className="rounded-lg border px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium ${
                    currentPage === page
                      ? "bg-blue-600 text-white"
                      : "border bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {page}
                </button>
              ),
            )}

            <button
              onClick={() =>
                setCurrentPage((page) => Math.min(page + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="rounded-lg border px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
