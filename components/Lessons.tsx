"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { WHATSAPP_LINK, WHATSAPP_MESSAGE } from "@/lib/constants";
import { trackWhatsApp } from "@/lib/analytics";
import { useSiteData } from "@/lib/SiteDataContext";
import FadeIn from "./FadeIn";

export default function Lessons() {
  const { t } = useLanguage();
  const site = useSiteData();
  const whatsappLink = site?.whatsappNumber
    ? `https://wa.me/${site.whatsappNumber}?text=${WHATSAPP_MESSAGE}`
    : WHATSAPP_LINK;

  return (
    <section id="lessons" className="section-pad bg-white">
      <div className="max-w-6xl mx-auto container-pad">
        <FadeIn>
          <div className="text-center mb-8">
            <p className="section-tag">{t.lessons.subtitle}</p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-neutral-900">
              {t.lessons.title}
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={0.05}>
          <div className="text-center mb-8">
            <p className="font-display text-2xl lg:text-3xl font-bold text-neutral-900 mb-2">
              {t.lessons.equalityHeadline}
            </p>
            <p className="text-neutral-500 text-base max-w-2xl mx-auto">
              {t.lessons.equalitySubtitle}
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.08}>
          <div className="flex justify-center mb-10">
            <p className="inline-flex items-center gap-2 bg-primary-50 border border-primary-100 text-primary-700 font-bold text-lg px-8 py-4 rounded-full shadow-sm">
              {t.lessons.audienceBadge}
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {/* French Lessons */}
          <FadeIn delay={0.1}>
            <div className="relative bg-gradient-to-br from-primary-600 to-primary-700 rounded-3xl p-8 text-white overflow-hidden h-full">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
              <div className="relative z-10">
                <span className="inline-flex items-center bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
                  {t.lessons.french.tag}
                </span>
                <img src="https://flagcdn.com/w80/fr.png" srcSet="https://flagcdn.com/w160/fr.png 2x" width={80} height={60} alt="French flag" className="mb-3 rounded-sm shadow-sm" />
                <h3 className="font-display text-3xl font-bold mb-2">
                  {t.lessons.french.title}
                </h3>
                <p className="text-primary-200 text-sm mb-6 font-medium">
                  {t.lessons.french.for}
                </p>
                <ul className="space-y-3">
                  {t.lessons.french.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-0.5 flex-shrink-0 w-5 h-5 bg-white/20 rounded-full flex items-center justify-center text-xs">
                        ✓
                      </span>
                      <span className={`text-sm leading-relaxed${i === 0 ? " font-bold" : ""}`}>{point}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center justify-center gap-2 w-full bg-white text-primary-700 font-semibold px-5 py-2.5 rounded-full text-sm hover:bg-primary-50 transition-colors shadow-md"
                  onClick={() => trackWhatsApp("lessons_french")}
                >
                  {t.lessons.ctaFrench}
                </a>
              </div>
            </div>
          </FadeIn>

          {/* English Lessons */}
          <FadeIn delay={0.2}>
            <div className="relative bg-gradient-to-br from-primary-600 to-primary-700 rounded-3xl p-8 text-white overflow-hidden h-full">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
              <div className="relative z-10">
                <span className="inline-flex items-center bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
                  {t.lessons.english.tag}
                </span>
                <img src="https://flagcdn.com/w80/gb.png" srcSet="https://flagcdn.com/w160/gb.png 2x" width={80} height={60} alt="British flag" className="mb-3 rounded-sm shadow-sm" />
                <h3 className="font-display text-3xl font-bold mb-2">
                  {t.lessons.english.title}
                </h3>
                <p className="text-primary-200 text-sm mb-6 font-medium">
                  {t.lessons.english.for}
                </p>
                <ul className="space-y-3">
                  {t.lessons.english.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-0.5 flex-shrink-0 w-5 h-5 bg-white/20 rounded-full flex items-center justify-center text-xs">
                        ✓
                      </span>
                      <span className={`text-sm leading-relaxed${i === 0 ? " font-bold" : ""}`}>{point}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center justify-center gap-2 w-full bg-white text-primary-700 font-semibold px-5 py-2.5 rounded-full text-sm hover:bg-primary-50 transition-colors shadow-md"
                  onClick={() => trackWhatsApp("lessons_english")}
                >
                  {t.lessons.ctaEnglish}
                </a>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Follow-up block */}
        <FadeIn delay={0.25}>
          <div className="bg-primary-50 border border-primary-100 rounded-3xl p-8 mb-6">
            <h3 className="font-display text-2xl font-bold text-neutral-900 mb-3">
              {t.lessons.followUp.title}
            </h3>
            <p className="text-neutral-600 text-sm leading-relaxed mb-4">
              {t.lessons.followUp.intro}
            </p>
            <p className="text-neutral-700 text-sm font-medium mb-3">
              {t.lessons.followUp.formatsIntro}
            </p>
            <ul className="space-y-2 mb-6">
              {t.lessons.followUp.formats.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 flex-shrink-0 w-5 h-5 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 text-xs font-bold">
                    ✓
                  </span>
                  <span className="text-sm text-neutral-600 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <div className="border-t border-primary-100 pt-5">
              <h4 className="font-semibold text-neutral-900 text-base mb-2">
                {t.lessons.followUp.parentsTitle}
              </h4>
              <p className="text-neutral-600 text-sm leading-relaxed mb-2">
                {t.lessons.followUp.parentsText}
              </p>
              <p className="text-neutral-600 text-sm leading-relaxed">
                {t.lessons.followUp.parentsExtra}
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Footer info */}
        <FadeIn delay={0.3}>
          <div className="bg-neutral-50 rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {t.lessons.footer.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 justify-center sm:justify-start"
              >
                <span className="text-neutral-600 font-medium text-sm">{item}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
