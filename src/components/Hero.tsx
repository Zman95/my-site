// Hero component: the big introduction area at the very top of the page —
// the first thing a visitor sees. Your name, tagline, and two buttons.
export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-sky-100 via-indigo-100 to-rose-100"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 px-6 py-24 sm:py-32">
        <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700">
          Aspiring IT Professional
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
          Hi, I&apos;m Zubair Khan
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
          I&apos;m an aspiring IT professional passionate about solving real-world
          problems through technology and continuous learning.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <a
            href="#contact"
            className="rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
          >
            Get in touch
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50"
          >
            Download Résumé
          </a>
        </div>
      </div>
    </section>
  );
}
