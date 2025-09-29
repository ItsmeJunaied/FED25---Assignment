import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import CategorySection from './components/CategorySection';
import HighlightsSection from './components/HighlightsSection';
import TestimonialSection from './components/TestimonialSection';
import SaleSection from './components/SaleSection';
import Footer from './components/Footer';

export const metadata = {
  title: "PIMJO | Premium Electronics Store",
  description: "Discover the latest electronics, smartphones, wearables and accessories at PIMJO.",
  keywords: ["electronics", "smartphones", "smartwatch", "laptop", "pimjo"],
  openGraph: {
    title: "PIMJO | Premium Electronics Store",
    description: "Latest electronics, smartphones, wearables and accessories.",
    url: "https://pimjo.local/",
    siteName: "PIMJO",
    images: [{ url: "/image/logo/logo_pimjo.png" }],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "PIMJO | Premium Electronics Store",
    description: "Latest electronics, smartphones, wearables and accessories.",
    images: ["/image/logo/logo_pimjo.png"]
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <Navbar />
      <Banner />
      <CategorySection />
      <HighlightsSection />
      <TestimonialSection />
      <SaleSection />
      <Footer />
    </div>
  );
}
