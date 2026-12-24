
import Link from "next/link";
import {
  MapPin,
  BriefcaseBusiness,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { jobs } from "@/data/jobs";




export default function FeaturedJobs() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-semibold uppercase tracking-wider text-blue-600">
              Latest Opportunities
            </p>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Featured Jobs
            </h2>

            <p className="mt-3 text-gray-600">
              Explore exciting career opportunities from leading employers.
            </p>
          </div>

          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-700"
          >
            View All Jobs
            <ArrowUpRight className="h-5 w-5" />
          </Link>
        </div>

        {/* Job Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {jobs.map((job) => (
            <article
              key={job.id}
              className="rounded-xl border border-gray-200 bg-white p-6 transition duration-300 hover:border-blue-300 hover:shadow-lg"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row">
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
                </div>

                <span className="h-fit rounded-lg bg-green-50 px-3 py-2 text-sm font-medium text-green-700">
                  {job.type}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {job.location}
                </span>

                <span className="flex items-center gap-2">
                  <BriefcaseBusiness className="h-4 w-4" />
                  {job.salary}
                </span>

                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  {job.posted}
                </span>
              </div>

              <div className="mt-6 border-t border-gray-100 pt-5">
                <Link
                  href={`/jobs/${job.id}`}
                  className="inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-700"
                >
                  View Details
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
