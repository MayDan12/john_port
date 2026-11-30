import Hero from "@/components/Hero";
import FeaturedWork from "@/components/FeaturedWork";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ClientMarquee from "@/components/ClientMarquee";
import ContactCTA from "@/components/ContactCTA";

// This is the main page component for the home route of the application. It imports various sections of the homepage and renders them in a vertical layout with spacing between each section. The sections include a hero section, client marquee, about section, featured work, services, process, testimonials, and a contact call-to-action. Each section is likely a separate React component that encapsulates its own content and styling.

// The Home component is structured to provide a comprehensive overview of the designer's portfolio and services, guiding visitors through the different aspects of the designer's work and expertise. The use of a flex column layout with gap spacing ensures that each section is visually distinct while maintaining a cohesive flow throughout the page.

export default function Home() {
  return (
    <div className="flex flex-col gap-8">
      <Hero />
      <ClientMarquee />
      <AboutSection />
      <FeaturedWork />
      <ServicesSection />
      <ProcessSection />
      <TestimonialsSection />
      <ContactCTA />
    </div>
  );
}
