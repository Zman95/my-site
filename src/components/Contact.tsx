// Contact component: how people can reach you. The mailto: and tel: links
// open the visitor's email app or phone dialer when clicked.
export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-slate-100 bg-white">
      <div className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Get in Touch</h2>
        <p className="mx-auto mt-3 max-w-xl text-lg text-slate-600">
          I&apos;m always open to connecting about opportunities in IT, cybersecurity,
          and cloud. Feel free to reach out.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="mailto:Zcramfhk@gmail.com"
            className="rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            Zcramfhk@gmail.com
          </a>
          <a
            href="tel:+13215048370"
            className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            (321) 504-8370
          </a>
        </div>
      </div>
    </section>
  );
}
