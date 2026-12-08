export default function Skills() {
  const skills = [
    "C Programming",
    "Java",
    "HTML",
    "CSS",
    "Python Programming",
    
  ];

  return (
    <main className="container">
      <h1 className="page-title">My Skills</h1>

      <section className="grid">
        {skills.map((skill, index) => (
          <div className="card" key={index}>
            <h3>{skill}</h3>
          </div>
        ))}
      </section>
    </main>
  );
}