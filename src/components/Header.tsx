// Header component: the bar that stays at the top of the page with your
// name and the navigation links. It's "sticky" so it stays visible as you scroll.
export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#top" className="text-lg font-bold tracking-tight text-slate-900">
          Zubair Khan
        </a>
        <ul className="flex items-center gap-4 text-sm font-medium text-slate-600 sm:gap-6">
          <li>
            <a href="#about" className="transition-colors hover:text-indigo-600">
              About
            </a>
          </li>
          <li>
            <a href="#skills" className="transition-colors hover:text-indigo-600">
              Skills
            </a>
          </li>
          <li>
            <a href="#ask" className="transition-colors hover:text-indigo-600">
              Ask AI
            </a>
          </li>
          <li>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-indigo-600"
            >
              Résumé
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="rounded-full bg-indigo-600 px-4 py-2 text-white transition-colors hover:bg-indigo-700"
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
