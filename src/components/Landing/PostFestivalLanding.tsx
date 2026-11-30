import React from "react";
import Image from "next/image";
import { Phone, MapPin, Heart } from "lucide-react";
import { FestivalStripe } from "@/components/Brand/FestivalStripe";
import { FESTIVAL_CONFIG } from "@/lib/config";

export function PostFestivalLanding() {
  const { teamContact } = FESTIVAL_CONFIG;

  return (
    <div className="min-h-screen flex flex-col bg-parchment text-ink-festival">
      {/* Top brand accent bar */}
      <FestivalStripe height="h-1.5" className="rounded-none" />

      <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-10 sm:py-16">
        <div className="w-full max-w-xl mx-auto space-y-7 sm:space-y-8">
          {/* Official KliK Landing Page Logo */}
          <header className="text-center space-y-3.5">
            <div className="w-full max-w-[270px] sm:max-w-[330px] md:max-w-[370px] mx-auto">
              <Image
                src="/assets/klik-logo-hero.png"
                alt="KliK — Kleinmond inniebos Kunstefees"
                width={1192}
                height={724}
                priority
                quality={95}
                className="w-full h-auto object-contain mx-auto drop-shadow-xs"
              />
            </div>

            <div className="space-y-1">
              <p className="font-serif font-bold text-sm sm:text-base tracking-wide text-terracotta-festival">
                {FESTIVAL_CONFIG.dates} • {FESTIVAL_CONFIG.location}
              </p>
              <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
                Stories • Poetry • Music • Art • Community
              </p>
            </div>
          </header>

          {/* Editorial Thank-You Card */}
          <article className="editorial-surface rounded-3xl overflow-hidden shadow-card">
            <FestivalStripe height="h-1" className="rounded-none" />

            <div className="p-6 sm:p-8 space-y-5 text-center sm:text-left">
              <div className="space-y-1.5">
                <span className="editorial-kicker inline-flex items-center gap-1.5 justify-center sm:justify-start">
                  <Heart className="w-3.5 h-3.5 fill-terracotta-festival text-terracotta-festival" aria-hidden="true" />
                  <span>Thank You • Dankie • Enkosi</span>
                </span>
                <h1 className="font-serif font-bold text-2xl sm:text-[28px] text-teal-festival leading-snug">
                  Thank You for a Wonderful KliK 2026 Festival
                </h1>
              </div>

              <div className="space-y-3.5 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-ink-festival/90">
                <p>
                  The curtains have closed on the 2026 Kleinmond inniebos Kunstefees, and our hearts are full. Thank you to everyone who joined us across Kleinmond from 27 to 29 November, including our audiences, artists, writers, poets, musicians, youth performers, volunteers, venues, and community partners.
                </p>
                <p>
                  Your warmth, creativity, and support made this festival a true celebration of stories, art, and community on the Overberg coast.
                </p>
                <p className="text-ink-muted text-[13.5px] sm:text-sm">
                  The festival companion app is now resting while we wrap up KliK 2026. We look forward to welcoming you back when we gather again.
                </p>
              </div>

              {/* Divider */}
              <div className="border-t border-parchment-300/80 pt-5 space-y-3.5 text-left">
                <div className="space-y-0.5">
                  <span className="editorial-kicker block">Stay in Touch</span>
                  <h2 className="font-serif font-bold text-lg text-teal-festival">
                    Contact the KliK Team
                  </h2>
                  <p className="text-xs sm:text-[13px] text-ink-muted leading-relaxed">
                    If you have any questions, feedback, or post-festival enquiries, you are welcome to reach out to the KliK team directly.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <a
                    href={teamContact.phoneHref}
                    className="min-h-[54px] px-4 py-3 rounded-2xl bg-teal-festival hover:bg-teal-light text-white transition-colors shadow-subtle flex items-center gap-3 group"
                  >
                    <span className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors">
                      <Phone className="w-4 h-4 text-mustard-light" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-parchment-200/85">
                        {teamContact.label}
                      </span>
                      <span className="block font-semibold text-sm sm:text-[15px] tabular-time tracking-tight">
                        {teamContact.phoneDisplay}
                      </span>
                    </span>
                  </a>

                  <div className="min-h-[54px] px-4 py-3 rounded-2xl bg-parchment-100 border border-parchment-300 flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-olive-festival/15 text-olive-festival flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                        Festival Home
                      </span>
                      <span className="block font-medium text-xs sm:text-[13px] text-teal-festival leading-snug">
                        {teamContact.location}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Subtle Footer */}
          <footer className="text-center space-y-1 pt-1">
            <p className="font-serif text-xs sm:text-[13px] text-teal-festival/80">
              Kleinmond inniebos Kunstefees (KliK)
            </p>
            <p className="text-[11px] text-ink-muted">
              Celebrate creativity. Connect community.
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}
