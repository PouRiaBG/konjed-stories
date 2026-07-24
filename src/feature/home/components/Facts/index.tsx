type FactsCopy = {
  items: { fact: string; title: string }[];
  title: string;
};

export function FunFactsSection({ copy }: { copy: FactsCopy }) {
  return (
    <section id="profile-facts" className="bg-card px-5 py-20 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-10 max-w-2xl text-4xl font-bold text-foreground text-balance">
          {copy.title}
        </h2>
        <div className="grid grid-cols-1 border-y border-border md:grid-cols-3">
          {copy.items.map((item, index) => (
            <div
              key={item.title}
              className="grid min-h-32 grid-cols-[3rem_minmax(0,1fr)] gap-4 border-b border-border py-6 md:border-b-0 md:border-r md:px-6 md:last:border-r-0"
            >
              <span className="text-sm font-bold text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-base font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-base leading-7 text-muted-foreground">
                  {item.fact}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
