import type { Dict } from "@/app/i18n";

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
          <section aria-labelledby="scientific-publications-title" className="mt-16 border-t border-white/20 pt-10 sm:mt-20 sm:pt-12">
            <div className="mb-7">
              <p className="label-caps-sm text-white/60 mb-3">Перевірені наукові джерела</p>
              <h3 id="scientific-publications-title" className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight">
                Наукові публікації
              </h3>
              <p className="mt-3 max-w-3xl text-white/75 leading-relaxed">
                Вибрані рецензовані роботи за участю Максима Байди. Посилання ведуть до бібліографічних записів PubMed, де можна перевірити авторство та вихідні дані.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {[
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
                },
              ].map((publication) => (
                <article key={publication.doi} className="flex flex-col rounded-[10px] border border-white/25 bg-white/10 p-5 sm:p-6">
                  <p className="text-sm text-white/65 mb-3">{publication.journal}</p>
                  <h4 className="text-lg font-semibold leading-snug mb-3">{publication.title}</h4>
                  <p className="text-xs text-white/65 leading-relaxed mb-4" lang="en">{publication.original}</p>
                  <p className="text-sm leading-relaxed text-white/85 mb-6">{publication.summary}</p>
                  <div className="mt-auto pt-4 border-t border-white/20 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <a href={publication.url} target="_blank" rel="noopener noreferrer" className="text-sm underline underline-offset-4 font-medium hover:text-white/70">
                      Перевірити в PubMed ↗
                    </a>
                    <span className="text-xs text-white/60">DOI: {publication.doi}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </section>
  );
}
