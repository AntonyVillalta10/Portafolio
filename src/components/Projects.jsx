import projects from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="py-5 bg-dark-subtle bg-opacity-10">
      <div className="container">
        <h2 className="fw-bold mb-4">Proyectos</h2>
        <div className="row g-4">
          {projects.map((p) => (
            <div className="col-md-6 col-lg-4" key={p.title}>
              <div className="card h-100 bg-dark border-secondary">
                <img src={p.image} alt={p.title} className="card-img-top object-fit-cover" style={{height:'180px'}} />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{p.title}</h5>
                  <p className="card-text text-secondary">{p.description}</p>
                  <div className="mt-auto">
                    <div className="d-flex flex-wrap gap-2 mb-3">
                      {p.tags.map(t => <span key={t} className="badge text-bg-secondary">{t}</span>)}
                    </div>
                    <div className="d-flex gap-2">
                      <a href={p.demo} className="btn btn-primary" target="_blank" rel="noreferrer">
                        <i className="bi bi-box-arrow-up-right me-1"></i> Demo
                      </a>
                      <a href={p.repo} className="btn btn-outline-light" target="_blank" rel="noreferrer">
                        <i className="bi bi-github me-1"></i> Repo
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
