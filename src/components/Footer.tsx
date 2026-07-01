// Footer component: the small bar at the very bottom of every page.
export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 py-8 text-sm text-slate-500 sm:flex-row">
        <p>&copy; 2026 Zubair Khan. All rights reserved.</p>
        <a
          href="https://github.com/Zman95"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-slate-600 transition-colors hover:text-indigo-600"
        >
          github.com/Zman95
        </a>
      </div>
    </footer>
  );
}
