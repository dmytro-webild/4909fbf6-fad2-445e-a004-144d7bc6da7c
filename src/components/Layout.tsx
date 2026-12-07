import { Outlet } from "react-router-dom";
import NavbarTabStrip from "@/components/navbars/NavbarTabStrip";
import FooterRulerIndex from "@/components/sections/footer/FooterRulerIndex";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="default" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarTabStrip
          brand="Tintulo"
          navItems={[
            {
              name: "Home",
              href: "#hero"
            },
            {
              name: "Products",
              href: "#gallery"
            },
            {
              name: "Features",
              href: "#services"
            },
            {
              name: "Impact",
              href: "#metrics"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Contact Us",
            href: "#contact"
          }}
          introDelay={1.6}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="default" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterRulerIndex
          wordmark="Tintulo"
          columns={[
            {
              title: "Explore",
              links: [
                {
                  text: "Home",
                  href: "#hero"
                },
                {
                  text: "Art Supplies",
                  href: "#gallery"
                },
                {
                  text: "Why Tintulo",
                  href: "#services"
                },
                {
                  text: "Our Reach",
                  href: "#metrics"
                },
                {
                  text: "Student Reviews",
                  href: "#testimonial"
                },
                {
                  text: "FAQ & Help",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Contact Us",
                  href: "#contact"
                },
                {
                  text: "Instagram",
                  href: "#"
                },
                {
                  text: "Pinterest",
                  href: "#"
                },
                {
                  text: "YouTube",
                  href: "#"
                }
              ]
            }
          ]}
          city="Amsterdam"
          timeZone="Europe/Amsterdam"
          copyright="© 2026 Tintulo. All rights reserved."
          backToTop="Back to top"
        />
      </footer>
    </div>
  );
}
