import type { Categories } from "../types/types";
import cover from "../img/cover.jpg";
import logo from "../img/logo.jpg";

const CafeMenu = () => {
  const categories: Categories[] = [
    { id: "drinks", label: "Drinks", emoji: "?" },
    { id: "cakes", label: "Cakes", emoji: "??" },
    { id: "pastries", label: "Pastries", emoji: "??" },
    { id: "frozen", label: "Frozen", emoji: "??" },
  ];

  const previewItems: Record<string, string[]> = {
    drinks: ["Espresso", "Americano", "Latte", "Iced Mocha"],
    cakes: ["Chocolate Cake", "Cheesecake", "Red Velvet", "Carrot Cake"],
    pastries: ["Croissant", "Pain au Chocolat", "Danish", "Cinnamon Roll"],
    frozen: ["Vanilla Gelato", "Chocolate Gelato", "Affogato", "Iced Float"],
  };

  return (
    <div className="min-h-screen bg-(--color-warm-white) text-(--color-text)">
      <header className="relative h-48 overflow-hidden sm:h-56">
        <img
          src={cover}
          alt="Cafe cover"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--color-espresso-dark)]/75 via-[color:var(--color-primary-brown)]/45 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/20 to-transparent" />

        <div className="absolute bottom-8 left-4 z-10 text-(--color-cream) sm:left-6">
          <p className="text-[11px] uppercase tracking-[0.24em] opacity-90">
            Mad Bites
          </p>
          <h1 className="text-2xl font-serif font-bold sm:text-3xl">
            Cafe Menu
          </h1>
        </div>

        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-12 w-full text-(--color-logo)"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M0,96L60,106.7C120,117,240,139,360,138.7C480,139,600,117,720,101.3C840,85,960,75,1080,80C1200,85,1320,107,1380,117.3L1440,128L1440,160L1380,160C1320,160,1200,160,1080,160C960,160,840,160,720,160C600,160,480,160,360,160C240,160,120,160,60,160L0,160Z"
          />
        </svg>
      </header>

      <nav className="sticky top-0 z-20 -mt-2 border-b border-(--color-primary-brown)/20 bg-(--color-logo) px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <img
              src={logo}
              alt="logo"
              className="h-12 w-9 rounded-sm object-cover"
            />
            <div className="shrink-0">
              <p className="text-sm font-serif font-bold text-(--color-text)">
                Mad Bites
              </p>
              <p className="text-[10px] font-serif font-semibold italic text-(--color-text-2)">
                Cafe & Desserts
              </p>
            </div>
          </div>

          <div className="h-8 w-px shrink-0 bg-(--color-espresso-dark)/40" />

          <p className="shrink-0 text-sm font-serif font-semibold italic text-(--color-text)">
            Our Menu
          </p>
        </div>

        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="shrink-0 rounded-full border border-(--color-primary-brown)/20 bg-(--color-cream) px-3 py-1.5 text-xs font-semibold shadow-sm transition hover:-translate-y-0.5 hover:shadow"
            >
              <span className="mr-1">{category.emoji}</span>
              {category.label}
            </a>
          ))}
        </div>
      </nav>

      <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-5">
        <section className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {categories.map((category) => (
            <a
              key={`${category.id}-card`}
              href={`#${category.id}`}
              className="rounded-xl border border-(--color-primary-brown)/10 bg-(--color-cream) p-3 shadow-sm"
            >
              <p className="text-lg leading-none">{category.emoji}</p>
              <p className="mt-1 text-sm font-semibold">{category.label}</p>
            </a>
          ))}
        </section>

        {categories.map((category) => (
          <section
            id={category.id}
            key={`${category.id}-section`}
            className="mb-6 scroll-mt-32 rounded-2xl border border-(--color-primary-brown)/10 bg-white/70 p-4 shadow-sm"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="text-lg font-serif font-bold text-(--color-text)">
                <span className="mr-2">{category.emoji}</span>
                {category.label}
              </h2>
              <span className="rounded-full bg-(--color-logo) px-2 py-1 text-xs font-semibold">
                Popular
              </span>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {previewItems[category.id].map((item, index) => (
                <div
                  key={`${category.id}-${item}`}
                  className="rounded-xl border border-(--color-primary-brown)/10 bg-(--color-warm-white) p-3"
                >
                  <p className="text-sm font-semibold">{item}</p>
                  <p className="mt-1 text-xs text-(--color-text)/70">
                    {index % 2 === 0
                      ? "Hot / Cold available"
                      : "Fresh batch today"}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
};

export default CafeMenu;
