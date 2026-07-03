// About component: paragraphs describing who you are, plus a gallery of your
// artwork. We use next/image (the <Image> component) to show the drawings —
// it automatically optimizes and lazy-loads them for faster page loads.
import Image from "next/image";

// Keeping the drawing list in an array lets us loop over it with .map() to
// render each image, instead of copy-pasting the same markup four times.
const drawings = [
  { src: "/drawing1.jpeg", alt: "Anime drawing by Zubair Khan" },
  { src: "/drawing2.jpeg", alt: "Anime drawing by Zubair Khan" },
  { src: "/drawing3.png", alt: "Anime drawing by Zubair Khan" },
  { src: "/drawing4.jpeg", alt: "Anime drawing by Zubair Khan" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-slate-100 bg-white">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">About Me</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-slate-600">
          <p>
            I&apos;m a senior at the University of Central Florida, currently pursuing a
            Bachelor&apos;s degree in Information Technology, with a strong interest in IT
            support, cybersecurity, Artificial Intelligence, and cloud technologies.
            Through coursework in programming, networking, operating systems,
            cybersecurity, and software development &mdash; along with hands-on technical
            projects &mdash; I&apos;ve strengthened my analytical thinking, problem-solving,
            and technical skills while building a solid foundation for a career in
            information technology.
          </p>
          <p>
            Alongside my technical work, my experience at one of the world&apos;s
            highest-volume Nike retail environments has strengthened my communication,
            teamwork, adaptability, and ability to thrive under pressure while
            delivering exceptional customer service.
          </p>
          <p>
            I&apos;m committed to continuously expanding my technical knowledge &mdash;
            currently studying for the CompTIA Security+ certification and staying up to
            date with emerging technologies in IT and cybersecurity. Through my
            coursework I&apos;ve gained hands-on experience with Amazon Web Services (AWS),
            developing a solid understanding of core cloud concepts and the AWS
            Management Console, and I continue to deepen my knowledge of cloud computing
            through independent learning.
          </p>
          <p>
            Outside of the classroom, I&apos;m a passionate artist who loves drawing anime.
            I create most of my work digitally, using drawing software and tablets, which
            has given me a hands-on appreciation for the creative technology and tools
            that power modern digital art &mdash; another way my curiosity for tech shows
            up in everyday life. I also make fitness a daily priority: I work out every
            single day, and the discipline, consistency, and goal-setting it takes carry
            straight over into how I approach my studies and my career.
          </p>
        </div>

        {/* Artwork gallery */}
        <div className="mt-12">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            My Artwork
          </h3>
          <p className="mt-2 text-slate-600">A few of my favorite anime drawings.</p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {drawings.map((drawing) => (
              <div
                key={drawing.src}
                className="relative aspect-square overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-sm transition-transform hover:scale-[1.03]"
              >
                <Image
                  src={drawing.src}
                  alt={drawing.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
