import React from "react";
import { Instagram, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";
import {
  CLUB_CONTACT_EMAIL,
  CLUB_WHATSAPP_DISPLAY,
  CLUB_WHATSAPP_NUMBER,
} from "@/lib/whatsapp";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Initiatives", href: "#initiatives" },
  { label: "Events", href: "#events" },
  { label: "Impact", href: "#impact" },
  { label: "Projects", href: "#projects" },
  { label: "Green Challenges", href: "#challenges" },
  { label: "Campus Map", href: "#campus-map" },
  { label: "Join Us", href: "#join" },
];

export function Footer() {
  return (
    <footer className="bg-deep-forest text-[var(--color-on-dark)] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Club Brand & College */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-white p-0.5 overflow-hidden shrink-0">
                <img
                  src="/Greenclub/images/tcet-green-club-logo.png"
                  alt="TCET Green Club official logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-white">
                  TCET Green Club
                </p>
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-on-dark-muted)]">
                  Grow · Protect · Sustain
                </p>
              </div>
            </div>

            <p className="text-sm text-[var(--color-on-dark-muted)] leading-relaxed max-w-md">
              Student-run sustainability &amp; environmental engineering club
              established in August 2023 at Thakur College of Engineering and
              Technology, Mumbai.
            </p>

            <div className="flex items-start gap-2 text-xs text-[var(--color-on-dark-muted)]">
              <MapPin className="w-4 h-4 text-[#7cc987] shrink-0 mt-0.5" />
              <span>
                Thakur College of Engineering and Technology, A-Block, Thakur
                Educational Campus, Shyamnarayan Thakur Marg, Thakur Village,
                Kandivali (East), Mumbai – 400101
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-base font-semibold text-white mb-3">
              Quick Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-[var(--color-on-dark-muted)]">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-serif text-base font-semibold text-white">
              Connect With Us
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--color-on-dark-muted)]">
              <li>
                <a
                  href="https://www.instagram.com/tcet_greenclub/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#7cc987]" />
                  <span>@tcet_greenclub</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/school/thakur-college-of-engineering-and-technology/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-[#7cc987]" />
                  <span>TCET Green Club · LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CLUB_CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#7cc987]" />
                  <span>{CLUB_CONTACT_EMAIL}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${CLUB_WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#7cc987]" />
                  <span>{CLUB_WHATSAPP_DISPLAY}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--color-on-dark-muted)]">
          <p>
            © {new Date().getFullYear()} TCET Green Club · Thakur College of
            Engineering and Technology, Mumbai.
          </p>
          <p>Collaborators: UNICEF Maharashtra · CEE · ACWADAM</p>
        </div>
      </div>
    </footer>
  );
}
