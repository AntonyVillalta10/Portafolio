const skills = [
  { name: 'React', level: 85 },
  { name: 'JavaScript (ES6+)', level: 90 },
  { name: 'Bootstrap 5', level: 95 },
  { name: 'Git/GitHub', level: 80 },
];

export default function Skills() {
  return (
    <section id="skills" className="py-5">
      <div className="container">
        <h2 className="fw-bold mb-4">Habilidades</h2>
        <div className="row g-4">
          {skills.map(s => (
            <div className="col-md-6" key={s.name}>
              <div className="d-flex justify-content-between">
                <span>{s.name}</span><span className="text-secondary">{s.level}%</span>
              </div>
              <div className="progress" role="progressbar" aria-valuenow={s.level} aria-valuemin="0" aria-valuemax="100">
                <div className="progress-bar" style={{width: `${s.level}%`}}></div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 d-flex flex-wrap gap-2">
          <span className="badge text-bg-secondary">HTML</span>
          <span className="badge text-bg-secondary">CSS</span>
          <span className="badge text-bg-secondary">Vite</span>
          <span className="badge text-bg-secondary">REST</span>
        </div>
      </div>
    </section>
  )
}
