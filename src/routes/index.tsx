import { createFileRoute } from "@tanstack/react-router";
import { CalendarCheck, Clock, MapPin } from "lucide-react";

import heroOsh from "@/assets/hero-osh.webp";
import lagmon from "@/assets/lagmon.webp";
import qozon from "@/assets/qozon.webp";
import shashlik from "@/assets/shashlik.webp";
import somsa from "@/assets/somsa.webp";
import { BookingForm } from "@/components/BookingForm";
import { PatternBand, Rosette, Star } from "@/components/Ornament";
import { Button } from "@/components/ui/button";
import { branches, brand, googleMapsUrl, menu, yandexMapsUrl } from "@/data/oshxona";

const title = "Qozon Osh — Toshkentdagi milliy taomlar oshxonasi";
const description =
  "Chorsu, Yunusobod va Chilonzorda o‘tinda pishgan to‘y oshi, tandir somsa va cho‘zma lag‘mon. Menyu, narxlar va xaritadagi manzillar.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function BrandMark() {
  return (
    <svg viewBox="0 0 40 40" className="size-9 text-gold" aria-hidden="true">
      <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle
        cx="20"
        cy="20"
        r="10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="2.6 3.2"
      />
      <circle cx="20" cy="20" r="3" fill="currentColor" />
    </svg>
  );
}

const favourites = [
  {
    img: somsa,
    alt: "Kunjut sepilgan tandir somsa, bittasi ochilgan, ichida go‘sht va piyoz",
    name: "Tandir somsa",
    line: "Go‘shti qiymalanmaydi, pichoqda to‘g‘raladi. Shuning uchun suvi ichida qoladi.",
  },
  {
    img: lagmon,
    alt: "Ko‘k naqshli kosada qo‘lda cho‘zilgan lag‘mon, ustida ko‘kat",
    name: "Cho‘zma lag‘mon",
    line: "Bir kosaga bitta uzun xamir ketadi. Usta uni ko‘z oldingizda cho‘zadi.",
  },
  {
    img: shashlik,
    alt: "Non ustida to‘rt six qo‘y go‘shti shashlik, yonida sirkali piyoz",
    name: "Ko‘mirda shashlik",
    line: "Saksovul ko‘miri, bir kecha piyozda turgan go‘sht. Kechki soat beshdan.",
  },
];

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <a href="#top" className="flex items-center gap-3">
            <BrandMark />
            <span className="font-display text-2xl tracking-wide text-gold">{brand.name}</span>
          </a>
          <nav className="hidden items-center gap-9 text-base md:flex">
            <a href="#menyu" className="hover:text-gold">
              Menyu
            </a>
            <a href="#qozon" className="hover:text-gold">
              Qozon boshida
            </a>
            <a href="#manzillar" className="hover:text-gold">
              Manzillar
            </a>
            <a href="#band-qilish" className="hover:text-gold">
              Band qilish
            </a>
          </nav>
          <Button asChild className="rounded-full px-5">
            <a href="#band-qilish">
              <CalendarCheck />
              Stol band qilish
            </a>
          </Button>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative">
          <Rosette className="slow-spin pointer-events-none absolute -top-40 -left-40 size-[26rem] text-gold opacity-15" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pt-32 pb-16 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:pt-40 lg:pb-24">
            <div>
              <p className="rise-in flex items-center gap-2.5 text-sm font-bold tracking-[0.2em] text-gold uppercase">
                <Star className="size-3" />
                Toshkent · 3 ta oshxona
              </p>
              <h1 className="mt-5 text-6xl leading-[0.95] sm:text-7xl lg:text-8xl">
                <span className="rise-in block [--d:0.1s]">Osh soat</span>
                <span className="rise-in block [--d:0.22s]">o‘n birda</span>
                <em className="rise-in block text-gold [--d:0.34s]">tayyor.</em>
              </h1>
              <p className="rise-in mt-7 max-w-md font-display [--d:0.5s] text-xl leading-relaxed text-muted-foreground">
                O‘tinda, cho‘yan qozonda, har kuni yangidan. Tugab qolsa — ertaga keling, isitib
                bermaymiz.
              </p>
              <div className="rise-in mt-9 flex flex-wrap gap-3 [--d:0.62s]">
                <Button asChild size="lg" className="h-12 rounded-full px-7 text-base">
                  <a href="#band-qilish">
                    <CalendarCheck />
                    Stol band qilish
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full bg-transparent px-7 text-base"
                >
                  <a href="#menyu">Menyu va narxlar</a>
                </Button>
              </div>
            </div>

            <div className="relative lg:-mr-24">
              <Rosette className="slow-spin pointer-events-none absolute -top-16 -right-10 size-72 text-gold opacity-25 max-lg:hidden" />
              <div className="relative overflow-hidden rounded-md">
                <img
                  src={heroOsh}
                  alt="Ko‘k naqshli laganda to‘y oshi: sariq sabzi, qo‘y go‘shti, sarimsoq, yonida achchiq-chuchuk va ko‘k choy"
                  width={1472}
                  height={1104}
                  fetchPriority="high"
                  className="settle-in aspect-[4/3] w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[14%] left-[40%]"
                >
                  {["0s", "1.5s", "3s"].map((d, i) => (
                    <span
                      key={d}
                      style={{ "--d": d, left: `${i * 1.4}rem` } as React.CSSProperties}
                      className="steam absolute block h-16 w-8 rounded-full bg-foreground/60 blur-xl"
                    />
                  ))}
                </div>
              </div>
              <p className="rise-in absolute -bottom-4 left-4 max-w-[15rem] -rotate-2 [--d:0.9s] rounded-sm bg-paper px-4 py-3 text-sm leading-snug text-ink shadow-xl sm:left-8">
                <span className="font-bold">To‘y oshi — 38 000 so‘m.</span> Bir lagan ikki kishiga
                yetadi.
              </p>
            </div>
          </div>
        </section>

        <PatternBand className="text-gold opacity-40" />

        {/* Favourites */}
        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="reveal max-w-xl">
            <h2 className="text-4xl sm:text-5xl">Odamlar nima uchun qaytib keladi</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Oshdan keyin eng ko‘p so‘raladigan uchta taom. Har birining o‘z ustasi bor.
            </p>
          </div>
          <div className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-6 lg:gap-10">
            {favourites.map((f, i) => (
              <figure key={f.name} className={`reveal group ${i === 1 ? "sm:mt-12" : ""}`}>
                <div className="overflow-hidden rounded-md">
                  <img
                    src={f.img}
                    alt={f.alt}
                    width={1152}
                    height={1440}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <figcaption className="mt-4">
                  <h3 className="flex items-center gap-2.5 text-2xl">
                    <Star className="size-3 text-gold" />
                    {f.name}
                  </h3>
                  <p className="mt-2 text-muted-foreground">{f.line}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Menu */}
        <section id="menyu" className="scroll-mt-6 bg-paper text-ink">
          <PatternBand className="text-wine" />
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-6">
              <h2 className="text-5xl sm:text-6xl">Menyu</h2>
              <p className="text-ink-soft">Narxlar so‘mda. Xizmat haqi olinmaydi.</p>
            </div>
            <div className="mt-10 grid gap-x-16 gap-y-12 md:grid-cols-2">
              {menu.map((group) => (
                <div key={group.title} className="reveal">
                  <h3 className="text-3xl italic">{group.title}</h3>
                  {group.hint ? <p className="mt-1 text-sm text-ink-soft">{group.hint}</p> : null}
                  <ul className="mt-5 space-y-5">
                    {group.dishes.map((d) => (
                      <li key={d.name}>
                        <div className="flex items-baseline">
                          <span className="text-lg font-bold">{d.name}</span>
                          {d.tag ? (
                            <span className="ml-2 shrink-0 rounded-full bg-wine px-2 py-0.5 text-xs font-medium text-paper">
                              {d.tag}
                            </span>
                          ) : null}
                          <span className="menu-leader" aria-hidden="true" />
                          <span className="shrink-0 font-display text-lg">{d.price}</span>
                        </div>
                        <p className="mt-0.5 text-ink-soft">{d.detail}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <PatternBand className="text-wine" />
        </section>

        {/* Story */}
        <section id="qozon" className="scroll-mt-6">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-24">
            <img
              src={qozon}
              alt="G‘isht o‘choq ustidagi katta cho‘yan qozonda bug‘lanib turgan osh, yonida laganlar"
              width={1536}
              height={1024}
              loading="lazy"
              className="reveal aspect-[3/2] w-full rounded-md object-cover"
            />
            <div className="reveal">
              <h2 className="text-4xl sm:text-5xl">Qozon boshida</h2>
              <div className="mt-6 space-y-4 text-lg text-muted-foreground">
                <p>
                  Oshpazlarimiz ertalab oltida keladi. Sabzi qo‘lda to‘g‘raladi, guruch uch marta
                  yuviladi, o‘choqqa o‘rik o‘tini qalanadi.
                </p>
                <p>
                  Bir qozonga 60 kilo guruch ketadi va u bir kunda bir marta damlanadi. Shuning
                  uchun tushdan keyin osh qolmasligi mumkin — buni kamchilik deb bilmaymiz.
                </p>
              </div>
              <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6">
                {[
                  ["06:00", "o‘choq yoqiladi"],
                  ["60 kg", "bir qozon guruch"],
                  ["11:00", "qozon ochiladi"],
                ].map(([n, l]) => (
                  <div key={l}>
                    <dt className="font-display text-3xl text-gold">{n}</dt>
                    <dd className="mt-1 text-sm text-muted-foreground">{l}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Branches */}
        <section
          id="manzillar"
          className="relative scroll-mt-6 overflow-hidden border-t border-border bg-card"
        >
          <Rosette className="slow-spin pointer-events-none absolute -right-48 -bottom-48 size-[30rem] text-gold opacity-10" />
          <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
            <div className="reveal max-w-xl">
              <h2 className="text-4xl sm:text-5xl">Qaysi biri sizga yaqin?</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Tugmani bossangiz, manzil telefoningizdagi xaritada ochiladi — yo‘lni o‘zi
                ko‘rsatadi.
              </p>
            </div>
            <ul className="mt-12 grid gap-6 lg:grid-cols-3">
              {branches.map((b, i) => (
                <li
                  key={b.id}
                  className="reveal flex flex-col rounded-md border border-border bg-background p-6 transition-colors duration-300 hover:border-gold"
                >
                  <p className="font-display text-sm text-gold">0{i + 1}</p>
                  <h3 className="mt-1 text-3xl">{b.name}</h3>
                  <p className="mt-3 text-muted-foreground">{b.note}</p>
                  <div className="mt-5 space-y-2.5 text-base">
                    <p className="grid grid-cols-[auto_minmax(0,1fr)] gap-2.5">
                      <MapPin className="mt-1 size-4 text-gold" aria-hidden="true" />
                      <span>
                        {b.address}
                        <span className="block text-sm text-muted-foreground">{b.landmark}</span>
                      </span>
                    </p>
                    <p className="grid grid-cols-[auto_minmax(0,1fr)] gap-2.5">
                      <Clock className="mt-1 size-4 text-gold" aria-hidden="true" />
                      <span>{b.hours}</span>
                    </p>
                  </div>
                  <div className="mt-auto grid grid-cols-2 gap-2.5 pt-6">
                    <Button asChild className="rounded-full">
                      <a
                        href={googleMapsUrl(b.mapQuery)}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${b.name} — Google Maps’da ochish`}
                      >
                        Google Maps
                      </a>
                    </Button>
                    <Button asChild variant="outline" className="rounded-full bg-transparent">
                      <a
                        href={yandexMapsUrl(b.mapQuery)}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${b.name} — Yandex Maps’da ochish`}
                      >
                        Yandex Maps
                      </a>
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Booking */}
        <section id="band-qilish" className="scroll-mt-6">
          <PatternBand className="text-gold opacity-40" />
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-16 lg:py-24">
            <div className="reveal">
              <h2 className="text-4xl sm:text-5xl">Stol band qilish</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Ariza qoldiring, o‘zimiz qo‘ng‘iroq qilib tasdiqlaymiz. Shoshilinch bo‘lsa,
                to‘g‘ridan to‘g‘ri telefon qiling.
              </p>
              <a
                href={brand.phoneHref}
                className="mt-6 inline-block font-display text-3xl text-gold hover:underline"
              >
                {brand.phone}
              </a>
            </div>
            <BookingForm />
          </div>
        </section>
      </main>

      <footer>
        <PatternBand className="text-gold opacity-40" />
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-10 sm:px-8">
          <div className="flex items-center gap-3">
            <BrandMark />
            <div>
              <p className="font-display text-xl text-gold">{brand.name}</p>
              <p className="text-sm text-muted-foreground">Toshkent, 2011-yildan beri</p>
            </div>
          </div>
          <div className="text-right max-sm:text-left">
            <a href={brand.phoneHref} className="font-display text-2xl hover:text-gold">
              {brand.phone}
            </a>
            <p className="text-sm text-muted-foreground">
              Katta buyurtma va to‘y oshi uchun bir kun oldin qo‘ng‘iroq qiling
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
