import type { Dict } from "@/app/i18n";

const publications = [
                {
                  title: "Шкала тяжкості бойових ушкоджень кінцівок (BTSS)",
                  original: "Blast Trauma Severity Scale for Combat-Related Extremity Injuries: Development and Internal Validation in 387 Military Patients",
                  journal: "Military Medicine · 2026",
                  summary: "Розробка та внутрішня валідація шкали оцінювання тяжкості бойових ушкоджень кінцівок на матеріалі 387 пацієнтів. Результати потребують зовнішньої перевірки.",
                  url: "https://pubmed.ncbi.nlm.nih.gov/43097692/",
                  doi: "10.1093/milmed/usag538",
                },
                {
                  title: "Тимчасова внутрішня стабілізація критичних дефектів кісток",
                  original: "Temporary Internal Stabilisation of Critical Long-bone Defects: A Strategy for Staged Limb Reconstruction",
                  journal: "Strategies in Trauma and Limb Reconstruction · 2025",
                  summary: "Опис підходу до тимчасової стабілізації під час етапної реконструкції великих дефектів довгих кісток.",
                  url: "https://pubmed.ncbi.nlm.nih.gov/42582209/",
                  doi: "10.5005/jp-journals-10080-1664",
                },
                {
                  title: "Біомеханіка тимчасової внутрішньої стабілізації",
                  original: "Temporary internal stabilisation for staged reconstruction of critical long-bone defects: A biomechanical study",
                  journal: "Injury · 2026",
                  summary: "Біомеханічне дослідження конструкції для тимчасової стабілізації на етапах реконструктивного лікування.",
                  url: "https://pubmed.ncbi.nlm.nih.gov/42784911/",
                  doi: "10.1016/j.injury.2026.113731",
                }
];


export default function Academic({ dict, lang }: { dict: Dict; lang: string }) {
  const t = dict.academic;
  return (
    <section id="academic" className="bg-tan-dark text-white py-20 sm:py-28 scroll-mt-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-12 label-caps-sm text-white/55">
          <span>04</span>
          <span className="w-16 h-px bg-white/25" />
          <span>{t.sectionLabel}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Text */}
          <div className="lg:col-span-7">
            <h2 className="font-sans leading-[1.05] tracking-[-0.02em] text-[clamp(2rem,4vw,3.25rem)] mb-8">
              <span className="font-light">{t.headingLight}</span>
              <span className="font-extrabold">{t.headingBold}</span>
              <span className="font-serif italic font-medium text-tan">.</span>
            </h2>

            <div className="space-y-5 text-white/85 leading-relaxed text-lg max-w-2xl">
              {t.paragraphs.map((p, i) => (
                <p key={i} className={i === 0 ? "" : "text-white/70 text-[17px]"}>
                  {p}
                </p>
              ))}
            </div>

            {/* Accent phrase */}
            <blockquote className="mt-12 pl-6 border-l-2 border-tan font-serif italic text-white/90 leading-snug text-[clamp(1.25rem,2vw,1.625rem)] max-w-xl">
              {t.quote}
            </blockquote>
          </div>

          {/* Mini-cards */}
          <div className="lg:col-span-5">
            <div className="border-y border-white/15 divide-y divide-white/15">
              {t.miniCards.map((card, i) => (
                <div key={card} className="flex items-center gap-5 py-6">
                  <span className="font-serif italic text-2xl text-white/40 leading-none w-8">
                    {`0${i + 1}`}
                  </span>
                  <span className="font-sans font-medium text-white text-lg leading-snug">
                    {card}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        {lang === "uk" && (
          <section aria-labelledby="scientific-publications-title" className="mt-10 border-t border-white/20 pt-7 sm:mt-12 sm:pt-8">
            <div className="mb-5">
              <p className="label-caps-sm text-white/60 mb-3">Перевірені наукові джерела</p>
              <h3 id="scientific-publications-title" className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight">
                Наукові публікації
              </h3>
              <p className="mt-3 max-w-3xl text-white/75 leading-relaxed">
                Вибрані публікації за участю Максима Байди. Бібліографічні дані та DOI доступні за посиланнями на першоджерела.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
              {publications.slice(0, 3).map((publication) => (
                <article key={publication.doi} className="rounded-[8px] border border-white/20 bg-white/5 px-5 py-4">
                  <p className="text-xs text-white/60 mb-2">{publication.journal}</p>
                  <h4 className="font-semibold text-base leading-snug mb-3">{publication.title}</h4>
                  <a href={publication.url} target="_blank" rel="noopener noreferrer" className="text-sm text-white/90 underline underline-offset-4 hover:text-white">
                    Публікація та DOI ↗
                  </a>
                </article>
              ))}
            </div>
            <div className="mt-5">
              <a
                href="https://orcid.org/0009-0002-3861-8116"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Переглянути всі наукові публікації у профілі ORCID"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-[8px] border border-white/35 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Інші публікації в ORCID <span aria-hidden="true">↗</span>
              </a>
            </div>
          </section>
        )}
      </div>
    </section>
  );
}
