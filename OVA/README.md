# OVA - Definiciones Formales en Teoría General de Sistemas

## 📋 Descripción

Objeto Virtual de Aprendizaje (OVA) desarrollado para la asignatura de Teoría General de Sistemas, enfocado en las definiciones formales de **Entrada, Proceso, Salida y Retroalimentación**.

Este proyecto educativo interactivo permite a los estudiantes comprender y aplicar los conceptos fundamentales de la Teoría General de Sistemas a través de contenido teórico, ejemplos prácticos, ejercicios interactivos, juegos educativos y evaluaciones.

## 🎯 Objetivos

### Objetivo General
Diseñar e implementar una Objeto Virtual de Aprendizaje (OVA) funcional, accesible y didáctica que permita comprender y enseñar las definiciones formales de entrada, proceso, salida y retroalimentación en la Teoría General de Sistemas.

### Objetivos Específicos
- Investigar y sintetizar el marco conceptual de las definiciones formales en TGS
- Aplicar principios de diseño instruccional y experiencia de usuario
- Desarrollar contenidos interactivos que fomenten el aprendizaje activo
- Implementar juegos y ejercicios para reforzar el conocimiento
- Evaluar el aprendizaje mediante un quiz interactivo con retroalimentación

## 🚀 Características

### ✅ Contenido Teórico Completo
- Contextualización e importancia del tema
- Definiciones formales con referencias académicas
- Características y tipos de cada componente
- Videos educativos integrados

### ✅ Ejemplos Prácticos
- Sistema de Manufactura
- Sistema Educativo
- Sistema de Software
- Sistema Biológico (Cuerpo Humano)
- Sistema Organizacional

### ✅ Ejercicios Interactivos
1. **Identificar Componentes del Sistema**: Clasificación de elementos
2. **Tipo de Retroalimentación**: Diferenciación entre positiva y negativa
3. **Diseña tu Propio Sistema**: Aplicación creativa de conceptos

### ✅ Juegos Educativos
1. **Conecta el Sistema**: Juego de arrastrar y soltar para clasificar elementos
2. **Simulador de Sistema**: Simulación interactiva de retroalimentación
3. **Desafío de Sistemas**: Quiz rápido con tiempo límite

### ✅ Evaluación Final
- Quiz de 10 preguntas con puntaje automático
- Temporizador de 15 minutos
- Retroalimentación detallada por pregunta
- Explicaciones de respuestas correctas

### ✅ Diseño Responsive
- Adaptable a dispositivos móviles, tablets y escritorio
- Navegación intuitiva y accesible
- Animaciones y efectos visuales modernos

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica del contenido
- **CSS3**: Estilos modernos con variables CSS, gradientes y animaciones
- **JavaScript (Vanilla)**: Interactividad y lógica de juegos/ejercicios
- **Font Awesome**: Iconografía
- **YouTube API**: Integración de videos educativos

## 📁 Estructura del Proyecto

```
OVA/
├── index.html              # Página principal con todo el contenido
├── css/
│   └── styles.css         # Estilos completos de la aplicación
├── js/
│   ├── main.js           # Funcionalidades generales y navegación
│   ├── exercises.js      # Lógica de ejercicios interactivos
│   ├── games.js          # Implementación de los 3 juegos
│   └── quiz.js           # Sistema de evaluación final
└── README.md             # Documentación del proyecto
```

## 🎮 Funcionalidades Interactivas

### Navegación
- Menú de navegación fijo con scroll suave
- Indicador de sección activa
- Botón de scroll to top
- Menú responsive para móviles

### Ejercicios
- Validación en tiempo real
- Retroalimentación inmediata con explicaciones
- Sistema de puntuación
- Indicadores visuales de correcto/incorrecto

### Juegos
1. **Conecta el Sistema**
   - Drag & drop de elementos
   - Verificación automática
   - Reinicio de juego

2. **Simulador de Sistema**
   - Control de temperatura en tiempo real
   - Tres tipos de retroalimentación
   - Visualización de comportamiento del sistema

3. **Desafío de Sistemas**
   - 5 preguntas con tiempo límite
   - Puntuación por velocidad y precisión
   - Resultados detallados

### Quiz Final
- 10 preguntas de opción múltiple
- Temporizador de 15 minutos
- Navegación entre preguntas
- Resultados con análisis detallado
- Explicaciones educativas

## 📚 Referencias Bibliográficas

1. Bertalanffy, L. V. (1968). *General System Theory: Foundations, Development, Applications.* George Braziller.
2. Checkland, P. (1981). *Systems Thinking, Systems Practice.* John Wiley & Sons.
3. Ackoff, R. L. (1971). Towards a System of Systems Concepts. *Management Science, 17*(11), 661-671.
4. Wiener, N. (1948). *Cybernetics: Or Control and Communication in the Animal and the Machine.* MIT Press.
5. Meadows, D. H. (2008). *Thinking in Systems: A Primer.* Chelsea Green Publishing.
6. Senge, P. M. (1990). *The Fifth Discipline: The Art and Practice of the Learning Organization.* Doubleday.
7. Forrester, J. W. (1961). *Industrial Dynamics.* MIT Press.
8. Churchman, C. W. (1968). *The Systems Approach.* Delacorte Press.

## 🚀 Cómo Usar

### Opción 1: Abrir Localmente
1. Descarga o clona el repositorio
2. Abre el archivo `index.html` en tu navegador web
3. Navega por las diferentes secciones usando el menú

### Opción 2: Desplegar en la Web
El proyecto puede desplegarse en:
- **GitHub Pages**: Repositorio público gratuito
- **Netlify**: Despliegue automático desde Git
- **Vercel**: Hosting rápido y gratuito

#### Desplegar en GitHub Pages:
```bash
# 1. Inicializar repositorio Git
git init
git add .
git commit -m "Initial commit - OVA TGS"

# 2. Crear repositorio en GitHub y conectar
git remote add origin https://github.com/tu-usuario/ova-tgs.git
git branch -M main
git push -u origin main

# 3. Activar GitHub Pages en Settings > Pages
# Seleccionar rama 'main' y carpeta raíz
```

## 💡 Características Técnicas

### Accesibilidad
- Navegación por teclado
- Etiquetas semánticas HTML5
- Contraste de colores adecuado
- Textos alternativos en elementos interactivos

### Rendimiento
- CSS optimizado con variables
- JavaScript modular
- Carga diferida de contenido
- Animaciones con CSS3

### Compatibilidad
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Dispositivos móviles iOS y Android

## 📱 Responsive Design

El diseño se adapta a diferentes tamaños de pantalla:
- **Desktop**: > 1024px - Vista completa con grid de 3 columnas
- **Tablet**: 768px - 1024px - Grid de 2 columnas
- **Mobile**: < 768px - Vista de una columna con menú hamburguesa

## 🎨 Paleta de Colores

```css
--primary-color: #2563eb      /* Azul principal */
--secondary-color: #7c3aed    /* Púrpura */
--entrada-color: #3b82f6      /* Azul para Entrada */
--proceso-color: #8b5cf6      /* Púrpura para Proceso */
--salida-color: #10b981       /* Verde para Salida */
--retroalimentacion-color: #f59e0b  /* Naranja para Retroalimentación */
```

## 🔧 Personalización

Para personalizar el contenido:

1. **Modificar información del autor**: Edita la sección de créditos en `index.html`
2. **Cambiar colores**: Ajusta las variables CSS en `:root` en `styles.css`
3. **Agregar preguntas al quiz**: Edita el array `quizQuestions` en `quiz.js`
4. **Modificar ejemplos**: Actualiza la sección de ejemplos en `index.html`

## 📊 Métricas de Aprendizaje

El OVA incluye sistemas de evaluación en:
- Ejercicios interactivos (retroalimentación inmediata)
- Juegos educativos (puntuación y tiempo)
- Quiz final (evaluación sumativa con 10 preguntas)

## 🤝 Contribuciones

Este es un proyecto educativo individual. Sin embargo, sugerencias y mejoras son bienvenidas.

## 📄 Licencia

Este proyecto fue desarrollado con fines educativos para la asignatura de Teoría General de Sistemas.

## 👨‍💻 Autor

**[Tu Nombre Completo]**
- Asignatura: Teoría General de Sistemas
- Institución: [Nombre de tu Universidad]
- Fecha: Mayo 2026

## 🙏 Agradecimientos

- A los autores de las referencias bibliográficas por sus contribuciones a la TGS
- A la comunidad de desarrolladores web por las herramientas open source
- Al profesor de la asignatura por la guía y orientación

---

**Nota**: Este OVA fue desarrollado como parte de un proyecto académico y cumple con todos los lineamientos establecidos para la evaluación de la asignatura Teoría General de Sistemas.
