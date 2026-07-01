// Skills component: a grid of "focus area" cards plus a list of coursework.
// Notice how we keep the data in arrays at the top, then loop over them with
// .map() to draw a card for each one — that's a very common React pattern.
const focusAreas = [
  {
    icon: "🛠️",
    title: "IT Support",
    description:
      "Troubleshooting hardware and software, and helping people solve real technical problems.",
  },
  {
    icon: "🔒",
    title: "Cybersecurity",
    description:
      "Security fundamentals and best practices — currently studying for CompTIA Security+.",
  },
  {
    icon: "🤖",
    title: "Artificial Intelligence",
    description:
      "Exploring how AI can be applied to solve real-world problems and improve workflows.",
  },
  {
    icon: "☁️",
    title: "Cloud (AWS)",
    description:
      "Core cloud concepts and the AWS Management Console, from coursework and self-study.",
  },
];

const coursework = [
  "Programming",
  "Networking",
  "Operating Systems",
  "Cybersecurity",
  "Software Development",
  "Cloud Computing",
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-slate-100 bg-slate-50">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          Skills &amp; Focus
        </h2>
        <p className="mt-3 text-lg text-slate-600">
          The areas I&apos;m building my career around.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {focusAreas.map((area) => (
            <div
              key={area.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="text-3xl">{area.icon}</div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{area.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{area.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Coursework &amp; Experience
          </h3>
          <ul className="mt-4 flex flex-wrap gap-3">
            {coursework.map((item) => (
              <li
                key={item}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
