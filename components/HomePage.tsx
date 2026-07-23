import { MobilePanel } from "@/components/layout/MobilePanel";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteModals } from "@/components/modals/SiteModals";
import { AboutUs } from "@/components/sections/AboutUs";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { OurServices } from "@/components/sections/OurServices";
import { OurTeam } from "@/components/sections/OurTeam";
import { Presentation } from "@/components/sections/Presentation";
import { ValuePillars } from "@/components/sections/ValuePillars";
import { ModalProvider } from "@/components/ui/ModalProvider";
import { ScrollToTop } from "@/components/ui/ScrollToTop";

export function HomePage() {
  return (
    <ModalProvider>
      <div className="app home">
        <MobilePanel />
        <div className="app__wrapper">
          <SiteHeader />
          <div className="app__content">
            <main className="app__main">
              <OurServices />
              <AboutUs />
              <ValuePillars />
              <Presentation />
              <OurTeam />
              <ContactFormSection />
            </main>
          </div>
          <SiteFooter />
        </div>
        <ScrollToTop />
        <SiteModals />
      </div>
    </ModalProvider>
  );
}
