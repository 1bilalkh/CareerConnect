import Link from "next/link";
import { Suspense } from "react";

import {
  MapPin,
  BriefcaseBusiness,
  Clock,
  ArrowLeft,
  CheckCircle,
} from "lucide-react";

import { jobs } from "@/data/jobs";

type JobDetailsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

// Main page: provides the Suspense boundary
export default function JobDetailsPage({ params }: JobDetailsPageProps) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-gray-50">
          <p className="text-lg text-gray-600">Loading job details...</p>
        </main>
      }
    >
      <JobDetails params={params} />
    </Suspense>
  );
}

// Child component: reads the dynamic route parameter
async function JobDetails({ params }: JobDetailsPageProps) {
  const { id } = await params;

  const job = jobs.find((item) => item.id === Number(id));

  if (!job) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-6">
        <h1 className="text-3xl font-bold text-gray-900">Job Not Found</h1>

        <p className="mt-3 text-gray-600">
          Sorry, this job opportunity does not exist.
        </p>

        <Link
          href="/jobs"
          className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-white"
        >
          Back to Jobs
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <Link
          href="/jobs"
          className="mb-8 inline-flex items-center gap-2 text-blue-600 hover:text-blue-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Jobs
        </Link>

        {/* Job Header */}
        <section className="rounded-xl border bg-white p-8 shadow-sm">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-600">
            {job.category}
          </span>

          <h1 className="mt-5 text-3xl font-bold text-gray-900 md:text-4xl">
            {job.title}
          </h1>

          <p className="mt-3 text-lg font-medium text-gray-600">
            {job.company}
          </p>

          <div className="mt-6 flex flex-wrap gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              {job.location}
            </span>

            <span className="flex items-center gap-2">
              <BriefcaseBusiness className="h-5 w-5" />
              {job.type}
            </span>

            <span className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              {job.posted}
            </span>
          </div>

          <p className="mt-6 text-2xl font-bold text-blue-600">{job.salary}</p>

          <Link
            href={`/jobs/${job.id}/apply`}
            className="mt-8 inline-block rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Apply Now
          </Link>
        </section>

        {/* Job Description */}
        <section className="mt-8 rounded-xl border bg-white p-8">
          <h2 className="text-2xl font-bold text-gray-900">Job Description</h2>

          <p className="mt-5 leading-8 text-gray-600">{job.description}</p>

          <h3 className="mt-8 text-xl font-bold text-gray-900">
            Key Responsibilities
          </h3>

          <ul className="mt-4 space-y-3">
            {(job.responsibilities ?? []).map((item) => (
              <li key={item} className="flex gap-3 text-gray-600">
                <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-green-600" />
                {item}
              </li>
            ))}
          </ul>

          <h3 className="mt-8 text-xl font-bold text-gray-900">Requirements</h3>

          <ul className="mt-4 space-y-3">
            {(job.requirements ?? []).map((item) => (
              <li key={item} className="flex gap-3 text-gray-600">
                <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-green-600" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
