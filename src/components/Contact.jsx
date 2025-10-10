export default function Contact() {
  // Datos de contacto (puedes modificarlos fácilmente)
  const contactInfo = {
    email: "antonyvilla72@gmail.com",
    github: "antonyvillalta",
    linkedin: "in/antonyvillalta",
    whatsapp: "+502999090"
  };

  // Funciones para redireccionar
  const handleEmailClick = () => {
    window.location.href = `mailto:${contactInfo.email}?subject=Contacto desde el portafolio`;
  };

  const handleGithubClick = () => {
    window.open(`https://github.com/${contactInfo.github}`, '_blank');
  };

  const handleLinkedinClick = () => {
    window.open(`https://linkedin.com/${contactInfo.linkedin}`, '_blank');
  };

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${contactInfo.whatsapp}`, '_blank');
  };

  return (
    <section id="contact" className="py-5 bg-dark text-light">
      <div className="container">
        <h2 className="fw-bold mb-4 text-center">¡Ponte en contacto conmigo!</h2>
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="p-5 rounded-4 bg-secondary border-0 shadow">
              <div className="row">
                {/* Email */}
                <div className="col-md-6 mb-4">
                  <div 
                    className="d-flex align-items-center contact-item p-3 rounded-3"
                    onClick={handleEmailClick}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="bg-primary rounded-circle p-3 me-3">
                      <i className="bi bi-envelope-fill fs-3"></i>
                    </div>
                    <div>
                      <h5 className="mb-1">Correo Electrónico</h5>
                      <p className="mb-0">{contactInfo.email}</p>
                    </div>
                  </div>
                </div>
                
                {/* GitHub */}
                <div className="col-md-6 mb-4">
                  <div 
                    className="d-flex align-items-center contact-item p-3 rounded-3"
                    onClick={handleGithubClick}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="bg-light rounded-circle p-3 me-3">
                      <i className="bi bi-github text-dark fs-3"></i>
                    </div>
                    <div>
                      <h5 className="mb-1">GitHub</h5>
                      <p className="mb-0">@{contactInfo.github}</p>
                    </div>
                  </div>
                </div>
                
                {/* LinkedIn */}
                <div className="col-md-6 mb-4">
                  <div 
                    className="d-flex align-items-center contact-item p-3 rounded-3"
                    onClick={handleLinkedinClick}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="bg-info rounded-circle p-3 me-3">
                      <i className="bi bi-linkedin fs-3"></i>
                    </div>
                    <div>
                      <h5 className="mb-1">LinkedIn</h5>
                      <p className="mb-0">/{contactInfo.linkedin}</p>
                    </div>
                  </div>
                </div>
                
                {/* WhatsApp */}
                <div className="col-md-6 mb-4">
                  <div 
                    className="d-flex align-items-center contact-item p-3 rounded-3"
                    onClick={handleWhatsAppClick}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="bg-success rounded-circle p-3 me-3">
                      <i className="bi bi-whatsapp fs-3"></i>
                    </div>
                    <div>
                      <h5 className="mb-1">WhatsApp</h5>
                      <p className="mb-0">{contactInfo.whatsapp}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Estilos adicionales */}
      <style>{`
        .contact-item {
          transition: all 0.3s ease;
          background-color: rgba(255, 255, 255, 0.05);
        }
        .contact-item:hover {
          background-color: rgba(255, 255, 255, 0.1);
          transform: translateY(-2px);
        }
      `}</style>
    </section>
  );
}