type StoryCopy = {
  body: string;
  eyebrow: string;
  faqs: { answer: string; question: string }[];
  seoNote: string;
  title: string;
};

export function SeoStorySection({ copy }: { copy: StoryCopy }) {
  return (
    <section id="faq" className="bg-background px-5 py-24 sm:px-6">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="section-eyebrow mb-5">{copy.eyebrow}</p>
          <h2 className="max-w-2xl text-4xl font-bold text-foreground text-balance md:text-5xl">
            {copy.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-foreground/80">
            {copy.body}
          </p>
          <p className="mt-6 border-l-2 border-accent pl-5 text-lg leading-relaxed text-foreground/80">
            {copy.seoNote}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {copy.faqs.map((item) => (
            <article
              key={item.question}
              className="rounded-lg border border-border bg-card p-6 shadow-sm"
            >
              <h3 className="text-lg font-bold leading-snug text-foreground">
                {item.question}
              </h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                {item.answer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
