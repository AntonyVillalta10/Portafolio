export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault()
    const form = e.target
    const name = form.name.value
    const email = form.email.value
    const message = form.message.value
    // Opción simple: abre correo con mailto
    window.location.href = `mailto:tuemail@dominio.com?subject=${encodeURIComponent('Contacto desde el portafolio')}&body=${encodeURIComponent(`Nombre: ${name}\nEmail: ${email}\n\n${message}`)}`
    form.reset()
  }

  return (
    <section id="contact" className="py-5">
      <div className="container">
        <h2 className="fw-bold mb-4">Contacto</h2>
        <div className="row g-4">
          <div className="col-lg-6">
            <form onSubmit={handleSubmit} className="needs-validation" noValidate>
              <div className="mb-3">
                <label className="form-label">Nombre</label>
                <input name="name" type="text" className="form-control bg-dark text-light border-secondary" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input name="email" type="email" className="form-control bg-dark text-light border-secondary" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Mensaje</label>
                <textarea name="message" rows="5" className="form-control bg-dark text-light border-secondary" required />
              </div>
              <button className="btn btn-primary">Enviar</button>
            </form>
          </div>
          <div className="col-lg-6">
            <div className="p-4 rounded-4 border border-secondary h-100">
              <h5 className="mb-3">También puedes encontrarme</h5>
              <ul className="list-unstyled">
                <li className="mb-2"><i className="bi bi-envelope me-2"></i>tuemail@dominio.com</li>
                <li className="mb-2"><i className="bi bi-linkedin me-2"></i>/in/tuusuario</li>
                <li className="mb-2"><i className="bi bi-github me-2"></i>@tuusuario</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
