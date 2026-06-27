import { useCallback, useState } from "react";
import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { AboutSection } from "./components/sections/AboutSection";
import { HeroSection } from "./components/sections/HeroSection";
import { SchedulerSection } from "./components/sections/SchedulerSection";
import { ServicesSection } from "./components/sections/ServicesSection";
import { TrustSection } from "./components/sections/TrustSection";
import { SchedulerModal } from "./components/scheduling/SchedulerModal";
import { SectionDivider } from "./components/ui/SectionHeader";

export default function App() {
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false);

  const openScheduler = useCallback(() => setIsSchedulerOpen(true), []);
  const closeScheduler = useCallback(() => setIsSchedulerOpen(false), []);

  const scrollToServices = useCallback(() => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const scrollToSchedule = useCallback(() => {
    document.getElementById("schedule")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Header onBookSurvey={openScheduler} />
      <main className="flex-1">
        <HeroSection
          onBookSurvey={scrollToSchedule}
          onViewServices={scrollToServices}
        />
        <SectionDivider />
        <ServicesSection onBookSurvey={scrollToSchedule} />
        <SectionDivider />
        <AboutSection />
        <TrustSection />
        <SectionDivider />
        <SchedulerSection />
      </main>
      <Footer />
      <SchedulerModal isOpen={isSchedulerOpen} onClose={closeScheduler} />
    </div>
  );
}
