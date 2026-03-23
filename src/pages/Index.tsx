import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import FeaturedRentals from "@/components/home/FeaturedRentals";
import HowItWorks from "@/components/home/HowItWorks";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import InquiryForm from "@/components/home/InquiryForm";
import ServiceAreaPreview from "@/components/home/ServiceAreaPreview";
import FAQPreview from "@/components/home/FAQPreview";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <FeaturedRentals />
      <HowItWorks />
      <WhyChooseUs />
      <ServiceAreaPreview />
      <FAQPreview />
      <InquiryForm />
    </Layout>
  );
};

export default Index;
