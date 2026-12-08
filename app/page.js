import Link from "next/link";

export default function Home() {
  return (
    <main className="container">
      <section className="hero">
        <h3>Welcome to My Portfolio</h3>
        <h1>Hello, I'm Radhika</h1>
        <h2>Computer Science Engineering Student</h2>

        <p>
          I am interested in programming, web development
          and learning new technologies.
        </p>

        <Link href="/about" className="btn">
          About Me
        </Link>
      </section>

      <section className="section">
        <h2>My Profile</h2>
        <p>
          I am a second-year engineering student.
          I enjoy learning new skills and developing projects.
        </p>
      </section>

      <section className="section">
        <h2>Explore My Portfolio</h2>
        <div className="grid">
          <Link href="/about" className="card">About Me</Link>
          <Link href="/skills" className="card">My Skills</Link>
          <Link href="/projects" className="card">My Projects</Link>
          <Link href="/experience" className="card">Experience</Link>
          <Link href="/achievements" className="card">Achievements</Link>
          <Link href="/contact" className="card">Contact Me</Link>
        </div>
      </section>
    </main>
  );
}