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
      { title: "Raindrop Garden Cafe · Garden dining in Purbachal, Dhaka" },
      {
        name: "description",
        content:
          "Discover Raindrop Garden Cafe in Purbachal Sector 1, Dhaka. Explore the garden setting, public dish references, table requests and location details.",
      },
      { property: "og:title", content: "Raindrop Garden Cafe · Purbachal, Dhaka" },
      {
        property: "og:description",
        content: "Garden dining under the open sky in Purbachal Sector 1, Dhaka.",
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