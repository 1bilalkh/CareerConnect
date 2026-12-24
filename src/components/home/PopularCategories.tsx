
import {
  Code,
  Landmark,
  Megaphone,
  Palette,
  Users,
  Headphones,
  BriefcaseBusiness,
  GraduationCap,
} from "lucide-react";

const categories = [
  {
    name: "Technology",
    jobs: "120+ Jobs",
    icon: Code,
  },
  {
    name: "Finance & Banking",
    jobs: "85+ Jobs",
    icon: Landmark,
  },
  {
    name: "Marketing",
    jobs: "65+ Jobs",
    icon: Megaphone,
  },
  {
    name: "Design",
    jobs: "45+ Jobs",
    icon: Palette,
  },
  {
    name: "Human Resources",
    jobs: "35+ Jobs",
    icon: Users,
  },
  {
    name: "Customer Support",
    jobs: "50+ Jobs",
    icon: Headphones,
  },
  {
    name: "Business",
    jobs: "70+ Jobs",
    icon: BriefcaseBusiness,
  },
  {
    name: "Education",
    jobs: "40+ Jobs",
    icon: GraduationCap,
  },
];

export default function PopularCategories() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <p className="font-semibold uppercase tracking-wider text-blue-600">
            Explore Opportunities
          </p>

          <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            Popular Job Categories
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Explore career opportunities across different industries
            and find the right role for your skills.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.name}
                className="group rounded-xl border border-gray-200 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-5 font-semibold text-gray-900">
                  {category.name}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {category.jobs}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
