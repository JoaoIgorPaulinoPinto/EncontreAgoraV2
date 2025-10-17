"use client";
import ServicesList from "@/components/ui/Listing/ServicesListing/ServicesList";
import BackgroundMap from "@/components/ui/Maps/BackgroundMap";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function HomePage() {
  return (
    <div style={{ height: "100%", width: "100%" }}>
      <BackgroundMap />
      <ServicesList />
      <ThemeToggle />
    </div>
  );
}
