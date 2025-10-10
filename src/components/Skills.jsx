import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import ProgressBar from 'react-bootstrap/ProgressBar';

const Skills = () => {
  const habilidades = [
    { nombre: 'React', nivel: 65 },
    { nombre: 'JavaScript', nivel: 70 },
    { nombre: 'HTML5', nivel: 66 },
    { nombre: 'PostgreSQL', nivel: 70 },
    { nombre: 'Css', nivel: 70 }
  ];

  return (
    <section id="skills" className="skills-section py-5">
      <Container>
        <h2 className="text-center mb-5">Habilidades Técnicas</h2>
        <Row>
          {habilidades.map((habilidad, index) => (
            <Col md={6} lg={4} key={index} className="mb-4">
              <div className="skill-item">
                <h5>{habilidad.nombre}</h5>
                <ProgressBar 
                  now={habilidad.nivel} 
                  label={`${habilidad.nivel}%`}
                  className="skill-progress"
                />
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Skills;