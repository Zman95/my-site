// About component: a few paragraphs describing who you are and your background.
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
        </div>
      </div>
    </section>
  );
}
