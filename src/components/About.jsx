export default function About() {
  return (
    <section id="about" className="py-5 bg-dark-subtle bg-opacity-10">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-md-5">
            {/* Puedes usar tu foto */}
            <div className="ratio ratio-1x1 rounded-4 overflow-hidden border border-secondary">
              <img src="/public/mi-foto.jpeg" alt="Foto" className="w-100 h-100 object-fit-cover" />
            </div>
          </div>
          <div className="col-md-7">
            <h2 className="fw-bold mb-3">Sobre mí</h2>
            <p className="text-secondary">
              
Futuro Ingeniero de Sistemas en formación avanzada. Actualmente, soy estudiante del décimo semestre en la Universidad Mariano Gálvez, donde he adquirido una base sólida en desarrollo de software, arquitectura de sistemas y gestión de proyectos. Mi enfoque se centra en transformar los conocimientos teóricos en soluciones web prácticas y de alto rendimiento.

            </p>
            <ul className="list-unstyled mt-3">
              <li className="mb-2"><i className="bi bi-check2-circle me-2"></i>React+Vite</li>
              <li className="mb-2"><i className="bi bi-check2-circle me-2"></i> Bootstrap 5</li>
              <li className="mb-2"><i className="bi bi-check2-circle me-2"></i>Javascript </li>
            </ul>
            <a className="btn btn-outline-light mt-3" href="#" target="_blank" rel="noreferrer">
              Descargar CV
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
