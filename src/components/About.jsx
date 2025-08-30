export default function About() {
  return (
    <section id="about" className="py-5 bg-dark-subtle bg-opacity-10">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-md-5">
            {/* Puedes usar tu foto */}
            <div className="ratio ratio-1x1 rounded-4 overflow-hidden border border-secondary">
              <img src="https://via.placeholder.com/800" alt="Foto" className="w-100 h-100 object-fit-cover" />
            </div>
          </div>
          <div className="col-md-7">
            <h2 className="fw-bold mb-3">Sobre mí</h2>
            <p className="text-secondary">
              Soy un desarrollador enfocado en React, Bootstrap y buenas prácticas. Me gusta crear experiencias 
              robustas, rápidas y fáciles de usar.
            </p>
            <ul className="list-unstyled mt-3">
              <li className="mb-2"><i className="bi bi-check2-circle me-2"></i>SPA con React / Vite</li>
              <li className="mb-2"><i className="bi bi-check2-circle me-2"></i>Responsive con Bootstrap 5</li>
              <li className="mb-2"><i className="bi bi-check2-circle me-2"></i>Buenas prácticas y deploy continuo</li>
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
