const sections = [
  {
    id: "about",
    title: "Hakkımda",
    note: "M2'de doldurulacak.",
  },
  {
    id: "skills",
    title: "Yetenekler",
    note: "M2'de doldurulacak.",
  },
  {
    id: "projects",
    title: "Projeler",
    note: "M3'te doldurulacak.",
  },
  {
    id: "contact",
    title: "İletişim",
    note: "M6'da doldurulacak.",
  },
];

export default function Home() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-24 px-6 py-24">
      <section className="flex flex-col gap-4">
        <p className="text-sm font-medium text-foreground/60">Merhaba, ben</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Ali Osman İlik
        </h1>
        <p className="max-w-xl text-lg text-foreground/70">
          Yazılım geliştirici. Bu site aşama aşama (M1–M6) inşa ediliyor —
          şu an temel iskelet: layout, gezinme ve tema desteği hazır.
        </p>
      </section>

      {sections.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-20">
          <h2 className="text-2xl font-semibold tracking-tight">
            {section.title}
          </h2>
          <p className="mt-2 text-foreground/60">{section.note}</p>
        </section>
      ))}
    </div>
  );
}
