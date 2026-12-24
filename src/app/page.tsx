
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import HeroSection from "@/components/home/HeroSection";
import PopularCategories from "@/components/home/PopularCategories";
import WhyChooseUs from "@/components/home/WhyChooseUs";

import FeaturedJobs from "@/components/jobs/FeaturedJobs";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <PopularCategories />
      <FeaturedJobs />
      <WhyChooseUs />
      <Footer />
    </main>
  );
}
