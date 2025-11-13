import { QuoteCard } from "@/components/QuoteCard";
import { quotes } from "@/data/quotes";

const resources = [
  {
    title: "Siyar A‘lām al-Nubalā’",
    description:
      "Biografia e plotë e Abdullah ibn Mubarekut nga imam Dhahabi, përfshirë vargjet dhe ngjarjet rreth tij.",
    href: "https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D9%84%D9%87_%D8%A8%D9%86_%D8%A7%D9%84%D9%85%D8%A8%D8%A7%D8%B1%D9%83"
  },
  {
    title: "Ḥilyat al-Awliyā’",
    description:
      "Përmbledhje klasikësh të Ebu Nuajmit ku ruhen shumë fjalë të zemërbutësisë nga Ibn Mubareku.",
    href: "https://dorar.net/article/2143/%D9%85%D9%86-%D9%83%D9%84%D8%A7%D9%85-%D8%B9%D8%A8%D8%AF-%D8%A7%D9%84%D9%84%D9%87-%D8%A8%D9%86-%D8%A7%D9%84%D9%85%D8%A8%D8%A7%D8%B1%D9%83"
  },
  {
    title: "Kitāb az-Zuhd",
    description:
      "Vepra e tij me hadithe dhe rrëfime rreth përulësisë, një thesar për temat e lotit dhe pendimit.",
    href: "https://ia802907.us.archive.org/BookReader/BookReaderImages.php?zip=/28/items/waq22565/01_22565_text.pdf&file=01_22565_text.pdf&scale=2"
  }
];

export default function Page() {
  return (
    <main className="relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_#f5e8d3,_#faf6f1_45%,_transparent_70%)]" />
      <section className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-20 md:px-10 lg:py-24">
        <header className="space-y-6 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-sand-500">
            Abdullah ibn Mubarek
          </p>
          <h1 className="font-display text-4xl leading-tight text-sand-900 sm:text-5xl">
            Fjalë për lotin dhe zemrën që përulet
          </h1>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-sand-700">
            Koleksion i shkurtër i thënieve dhe rrëfimeve autentike që tregojnë se si
            dijetari i madh e shihte lotin si shenjë të sinqeritetit. Secila thënie vjen
            me burimin klasik dhe përkthim në gjuhën shqipe.
          </p>
        </header>

        <section className="grid gap-8 md:grid-cols-2">
          {quotes.map((quote) => (
            <QuoteCard key={quote.id} quote={quote} />
          ))}
        </section>

        <section className="rounded-3xl border border-sand-200 bg-white/80 p-10 shadow-sm backdrop-blur">
          <h2 className="font-display text-2xl text-sand-900">
            Çfarë mësojmë nga këto fjalë
          </h2>
          <ul className="mt-6 space-y-3 text-sand-700">
            <li>
              <strong className="text-sand-800">Loti si shenjë e zemrës së gjallë:</strong> loti
              që shoqëron pendimin është më i çmuar se veprat formale pa përulësi.
            </li>
            <li>
              <strong className="text-sand-800">Leximi që zbut zemrën:</strong> tekstet e
              përkushtimit e tronditën Ibn Mubarekun deri në lot, duke kujtuar nevojën për
              reflektim të sinqertë.
            </li>
            <li>
              <strong className="text-sand-800">Veprimi pas lotit:</strong> vargjet e tij e
              lidhin lotin me veprimin dhe sakrificën, për ta mbajtur besimin të gjallë.
            </li>
          </ul>
        </section>

        <section className="space-y-6">
          <h2 className="font-display text-2xl text-sand-900">Burime për lexim të mëtejshëm</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {resources.map((resource) => (
              <a
                key={resource.title}
                href={resource.href}
                className="block rounded-2xl border border-sand-200 bg-white/80 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <h3 className="font-display text-xl text-sand-900">{resource.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-sand-700">
                  {resource.description}
                </p>
              </a>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
