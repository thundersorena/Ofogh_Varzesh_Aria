import { BlogArticleSection } from '../../data/blog';

interface ArticleContentProps {
  sections: BlogArticleSection[];
}

export function ArticleContent({ sections }: ArticleContentProps) {
  return (
    <div className="space-y-10">
      {sections.map((section, idx) => (
        <section key={section.id} id={section.id} className="scroll-mt-28 space-y-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold tabular-nums text-[#F58220]">
              0{idx + 1}.
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#111111] leading-snug">
              {section.heading}
            </h2>
          </div>

          <div className="space-y-4">
            {section.paragraphs.map((paragraph, pIdx) => (
              <p
                key={pIdx}
                className="text-base text-[#333333] leading-[1.9] text-justify sm:text-right"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
