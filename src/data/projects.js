// data/projects.js

// Ya NO se importan los archivos PDF
// import tarea1 from '../assets/pdfs/Tarea 1.2.-Mapa conceptual e investigacion.pdf?url';
// ... etc.

export default [
    {
        id: 1,
        titulo: 'Tarea 1.2: Mapa Conceptual e Investigación',
        conceptosClave: ['Aseguramiento de Calidad', 'Ciclo de Vida de Software', 'Estándares ISO'],
        contenido: `
            ### Resumen del Mapa Conceptual
            Esta tarea se centró en la definición y relación de los **conceptos fundamentales del aseguramiento de la calidad de software**. Se exploraron temas como:
            
            * **Aseguramiento de la Calidad (QA):** Definición y su rol proactivo en el ciclo de vida del desarrollo.
            * **Control de Calidad (QC):** Diferencia con el QA y su enfoque reactivo (pruebas).
            * **Estándares Clave:** Introducción a **ISO 25010** y **CMMI** como marcos de referencia para la madurez del software.
        `,
    },
    {
        id: 2,
        titulo: 'Tarea 2: Análisis Crítico de Calidad de Software',
        conceptosClave: ['ISO 25010', 'Análisis de Estándares', 'Metodologías Ágiles'],
        contenido: `
            ### Análisis Crítico de Estándares Internacionales
            Análisis de cómo la implementación de **estándares internacionales (ISO/IEC 25010)** impacta en la madurez y la eficiencia de los procesos de desarrollo. El documento incluye:
            
            1.  **Evaluación de Atributos:** Cómo medir la funcionalidad, usabilidad y rendimiento.
            2.  **Adaptación:** Un análisis crítico sobre la adaptación de marcos de trabajo (como **Scrum** o **Kanban**) para asegurar la calidad de manera continua.
        `,
    },
    {
        id: 3,
        titulo: 'Tarea 3: Guía OWASP y Casos de Prueba',
        conceptosClave: ['OWASP Top 10', 'Pruebas de Seguridad', 'Aserciones'],
        tiposAserciones: ['Estilo assert', 'Estilo expect', 'Estilo should'],
        contenido: `
            ## Investigación Guía OWASP Top 10
            Análisis a profundidad de los **10 riesgos de seguridad más críticos** para aplicaciones web (OWASP Top 10), con énfasis en la mitigación de fallas como:
            
            * **Broken Access Control (A01)**: Estrategias para proteger el acceso a recursos.
            * **Injection (A03)**: Prevención de inyección SQL, NoSQL y comandos.
            * **Insecure Design (A04)**: Fomentando una arquitectura segura desde el inicio.

            ## Diseño de Planes y Casos de Prueba
            Se diseñaron planes de prueba detallados para un módulo de autenticación, incluyendo:
            
            * **Requisitos:** Distinción entre explícitos e implícitos.
            * **Casos de Prueba:** Más de 50 casos para validar funcionalidad y seguridad.
            * **Aserciones Programáticas:** Uso de diferentes estilos (assert, expect) para la automatización de pruebas.
        `,
    },
    {
        id: 4,
        titulo: 'Clase 5 - Tarea',
        conceptosClave: ['Diseño de Pruebas', 'Técnicas de Testing', 'Defectos'],
        contenido: `
            ### Técnicas de Diseño de Pruebas
            Esta tarea cubrió las principales técnicas utilizadas para diseñar casos de prueba efectivos:
            
            * **Particionamiento de Equivalencia:** Reducción de la cantidad de casos de prueba necesarios.
            * **Análisis de Valor Límite:** Enfoque en los límites de los rangos de entrada.
            * **Pruebas de Tabla de Decisión:** Útil para sistemas con muchas condiciones y acciones.
            
            También se incluyó la clasificación y ciclo de vida de los defectos encontrados durante la etapa de testing.
        `,
    },
];