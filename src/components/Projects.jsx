import React, { useState } from 'react';
// Importa tus datos modificados
import projects from '../data/projects'; 

// --- Componente Modal para mostrar detalles ---
const ProjectModal = ({ project, onClose }) => {
    // Si no hay proyecto seleccionado, no renderizar nada
    if (!project) return null;

    return (
        // Fondo oscuro (backdrop) que cubre toda la pantalla
        <div className="modal-backdrop" onClick={onClose}>
            {/* Contenido del modal, detiene la propagación de clic para evitar que el modal se cierre al hacer clic dentro */}
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="close-button">X</button>
                <h2>{project.titulo}</h2>
                <hr />

                {/* 🚨 PELIGRO: Usamos dangerouslySetInnerHTML. Esto renderiza el HTML/Markdown básico 
                   que pusimos en 'contenido'. Solo haz esto con contenido que controlas. */}
                <div 
                    className="project-details-body" 
                    // El contenido debe ser un string que contenga la estructura HTML (como los 'h3' y 'ul')
                    dangerouslySetInnerHTML={{ __html: project.contenido }} 
                />

                <p className="modal-tags">
                    **Conceptos Clave:** {project.conceptosClave.join(', ')}
                </p>
                
            </div>
        </div>
    );
};
// ------------------------------------------------

const Projects = () => {
    // Estado para guardar el proyecto seleccionado, si es null, el modal está cerrado
    const [selectedProject, setSelectedProject] = useState(null);

    // Función para cerrar el modal
    const closeModal = () => setSelectedProject(null);

    return (
        <section id="proyectos">
            <h1>Entregables Académicos</h1>
            <div className="projects-grid">
                {projects.map((project) => (
                    <div key={project.id} className="project-card">
                        <h3>{project.titulo}</h3>
                        
                        {/* Muestra una vista previa de los primeros 120 caracteres del contenido */}
                        <p className="preview-text">
                            {project.contenido.substring(0, 120).trim()}... 
                        </p> 

                        <div className="concepts-list">
                            {/* Muestra las primeras 3 etiquetas */}
                            {project.conceptosClave.slice(0, 3).map(c => (
                                <span key={c} className="concept-tag">{c}</span>
                            ))}
                        </div>
                        
                        {/* Botón que establece el proyecto en el estado para abrir el modal */}
                        <button 
                            className="details-button"
                            onClick={() => setSelectedProject(project)}
                        >
                            Ver Análisis Completo
                        </button>
                    </div>
                ))}
            </div>
            
            {/* Renderiza el modal si hay un proyecto seleccionado (selectedProject no es null) */}
            <ProjectModal 
                project={selectedProject} 
                onClose={closeModal} 
            />
        </section>
    );
};

export default Projects;