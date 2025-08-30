export default function Hero() {
  return (
    <header id="home" className="py-5" style={{minHeight: '90vh', display: 'grid', placeItems: 'center'}}>
      <div className="container text-center">
        <p className="text-uppercase text-secondary mb-2">Desarrollador Web</p>
        <h1 className="display-4 fw-bold">Creo sitios y apps modernas con React</h1>
        <p className="lead mt-3 text-secondary">
          Me enfoco en rendimiento, accesibilidad y un diseño limpio usando Bootstrap.
        </p>
        <div className="d-flex gap-3 justify-content-center mt-4">
          <a href="#projects" className="btn btn-primary btn-lg">
            Ver proyectos
          </a>
          <a href="#contact" className="btn btn-outline-light btn-lg">
            Contáctame
          </a>
        </div>
      </div>
    </header>
  )
}
