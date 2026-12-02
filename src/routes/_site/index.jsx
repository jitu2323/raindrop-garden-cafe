import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import StorySection from "@/components/site/StorySection";
import SignatureSection from "@/components/site/SignatureSection";
import MenuSection from "@/components/site/MenuSection";
import GallerySection from "@/components/site/GallerySection";
import ReserveSection from "@/components/site/ReserveSection";
import VisitSection from "@/components/site/VisitSection";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "Raindrop Garden Cafe · Royal garden dining in Purbachal, Dhaka" },
      {
        name: "description",
        content:
          "A concept website for Raindrop Garden Cafe in Purbachal Sector 1, Dhaka: multi-cuisine garden dining behind Sheikh Hasina Cricket Stadium, open daily until midnight.",
      },
      { property: "og:title", content: "Raindrop Garden Cafe · Purbachal, Dhaka" },
      {
        property: "og:description",
        content: "Garden dining under the open sky in Purbachal Sector 1. Open daily, 12 PM to 12 AM.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <StorySection />
      <SignatureSection />
      <MenuSection />
      <GallerySection />
      <ReserveSection />
      <VisitSection />
    </>
  );
}