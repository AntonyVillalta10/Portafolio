export default function Footer() {
  return (
    <footer className="py-4 bg-dark border-top border-secondary">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
        <span className="text-secondary">© {new Date().getFullYear()} TuNombre</span>
        <div className="d-flex gap-3 mt-3 mt-md-0">
          <a href="#home" className="link-light">Inicio</a>
          <a href="#projects" className="link-light">Proyectos</a>
          <a href="#contact" className="link-light">Contacto</a>
        </div>
      </div>
    </footer>
  )
}
