import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import StorySection from "@/components/site/StorySection";
import SignatureSection from "@/components/site/SignatureSection";
import MenuSection from "@/components/site/MenuSection";
import GallerySection from "@/components/site/GallerySection";
import ReserveSection from "@/components/site/ReserveSection";
import VisitSection from "@/components/site/VisitSection";
import { CAFE } from "@/components/site/cafe";
const seoPhone = CAFE.phoneDisplay[0];
const seoDescription = `Garden dining in Purbachal Sector 1, Dhaka. Reserve a table or call ${seoPhone}.`;
const cafeJsonLd = { "@context": "https://schema.org", "@type": "CafeOrCoffeeShop", name: CAFE.name, telephone: "+88" + CAFE.phones[0], address: { "@type": "PostalAddress", streetAddress: CAFE.addressLine1 + ", " + CAFE.addressLine2, addressLocality: "Purbachal", addressRegion: "Dhaka", addressCountry: "BD" }, openingHours: CAFE.hoursSchema };
export const Route=createFileRoute("/_site/")({
 head:()=>({meta:[{title:"Raindrop Garden Cafe · Garden dining in Purbachal, Dhaka"},{name:"description",content:seoDescription},{property:"og:title",content:"Raindrop Garden Cafe · Purbachal, Dhaka"},{property:"og:description",content:"Garden dining in Purbachal Sector 1, Dhaka. Reserve a table or call 01713-313171."},{property:"og:type",content:"website"}],scripts:[{type:"application/ld+json",children:JSON.stringify(cafeJsonLd)}]}),
 component:HomePage
});
function HomePage(){return <><Hero/><Marquee/><StorySection/><SignatureSection/><MenuSection/><GallerySection/><ReserveSection/><VisitSection/></>}
