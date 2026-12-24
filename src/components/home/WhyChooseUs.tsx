
import {
  ShieldCheck,
  BriefcaseBusiness,
  Send,
  TrendingUp,
} from "lucide-react";

const benefits = [
  {
    title: "Verified Employers",
    description:
      "Explore opportunities from trusted employers and organizations.",
    icon: ShieldCheck,
  },
  {
    title: "Thousands of Jobs",
    description:
      "Discover career opportunities across multiple industries.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Easy Applications",
    description:
      "Apply for jobs through a simple and convenient application process.",
    icon: Send,
  },
  {
    title: "Career Growth",
    description:
      "Find opportunities that help you develop your skills and career.",
    icon: TrendingUp,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p className="font-semibold uppercase tracking-wider text-blue-600">
            Why CareerConnect?
          </p>

          <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            Build Your Career With Confidence
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            We make your job search easier by connecting talented
            professionals with the right employers.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="rounded-xl border border-gray-200 p-7 text-center transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="mt-5 text-lg font-bold text-gray-900">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
