export default function About() {
  return (
    <main className="container">
      <h1 className="page-title">About Me</h1>

      <section className="card">
        <h2>Personal Information</h2>
        <p>Name: Radhika</p>
        <p>Course: Computer Science Engineering</p>
        <p>Year: Second Year</p>
        <p>Location: Ballari, Karnataka</p>
      </section>

      <section className="card">
        <h2>Education</h2>
        <p>
          Sahyadri College of Engineering and Management
        </p>
        <p>BE - Computer Science Engineering</p>
        <p>Currently studying in Second Year</p>
      </section>

      <section className="card">
        <h2>Interests and Career Goals</h2>
        <p>
          I am interested in programming, technology
          and web development. My goal is to become
          a skilled software professional.
        </p>
      </section>
    </main>
  );
}