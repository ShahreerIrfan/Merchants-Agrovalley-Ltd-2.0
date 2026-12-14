import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CompanyProfileSection from "@/components/sections/CompanyProfileSection";
import AgroPortfolioSection from "@/components/portfolio/AgroPortfolioSection";
import BusinessModelSection from "@/components/business-model/BusinessModelSection";
import { getNavCategories } from "@/lib/navCategories";

export default async function HomePage() {
  const categories = await getNavCategories();

  return (
    <main className="min-h-screen flex flex-col bg-white overflow-x-clip">
      {/* Sticky Premium Navbar */}
      <Navbar categories={categories} />

      {/* Full-width Hero Section with Background, Overlay, Content and Category Strip */}
      <HeroSection />

      {/* Company Profile & Governance Section */}
      <CompanyProfileSection />

      {/* Merchants Agro Valley LTD Agro Portfolio Section */}
      <AgroPortfolioSection />

      {/* Our Integrated Business Model Section */}
      <BusinessModelSection />
    </main>
  );
}
