import { MessageCircle } from "lucide-react";

// Same footer as the home page (content/home.html, section 11), as a React component.
// Home page anchors point back to the home page ("/#about" …).
const QUICK_LINKS = [
  { label: "About GOGO", href: "/#about" },
  { label: "Camp Activities", href: "/#experience" },
  { label: "Astro-Camping & Observatory", href: "/#astrocamping" },
  { label: "Book Dates", href: "/#booking" },
  { label: "Field Guide & Packing", href: "/#fieldguide" },
];

const CAMP_RULES = [
  "Leave no trace & zero plastic waste",
  "Respect quiet hours after 11 PM",
  "Supervised pet & kid friendly camp",
  "Campfire safety strictly observed",
];

export default function SiteFooter() {
  return (
    <footer className="relative -mt-px border-t border-[#173D2B]/10 bg-[#E6DECD] py-16 font-sans text-[#222521]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#173D2B] font-serif font-bold text-[#F8F4EA]">
                G
              </div>
              <span className="font-serif text-lg font-bold uppercase tracking-widest text-[#173D2B]">GOGO CAMPING</span>
            </div>
            <p className="text-xs leading-relaxed text-[#222521]/80">
              Jawadhu Hills, Eastern Ghats, Tamil Nadu, India. Getting people closer to nature since 2012.
            </p>
            <p className="text-xs font-medium text-[#173D2B]">Coordinates: 12.6360° N, 78.7547° E</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#173D2B]">Quick Links</h4>
            <ul className="space-y-2 text-xs text-[#222521]/80">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="font-medium transition-colors hover:text-[#173D2B]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Camp Rules */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#173D2B]">Camp Rules</h4>
            <ul className="space-y-2 text-xs text-[#222521]/80">
              {CAMP_RULES.map((rule) => (
                <li key={rule}>• {rule}</li>
              ))}
            </ul>
          </div>

          {/* Get In Touch */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#173D2B]">Get In Touch</h4>
            <p className="mb-2 text-xs text-[#222521]/80">Have custom group booking or astronomy questions?</p>
            <a href="mailto:camp@gogojawadhu.in" className="block text-xs font-semibold text-[#173D2B] hover:underline">
              camp@gogojawadhu.in
            </a>
            <a href="tel:+919876543210" className="mt-1 block text-xs text-[#222521]/80">
              +91 (Jawadhu Basecamp)
            </a>
            <div className="mt-4">
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#173D2B] px-3 py-1.5 text-xs font-medium text-[#F8F4EA] transition-colors hover:bg-[#22533c]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#173D2B]/10 pt-8 text-xs text-[#6a7165] sm:flex-row">
          <p>© 2026 GOGO Camping Jawadhu. All rights reserved.</p>
          <p>Typography: Fraunces, Caveat, DM Sans • Designed for Jawadhu Highlands</p>
        </div>
      </div>
    </footer>
  );
}
