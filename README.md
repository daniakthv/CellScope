# CellScope

**Explora, comprende y domina la biología celular.**

Aplicación web educativa para estudiantes de bachillerato. Reúne tarjetas de estudio, un laboratorio celular interactivo y estadísticas de aprendizaje basadas en la actividad real de cada estudiante.

Está hecha con HTML5, CSS3 y JavaScript sin dependencias. No necesita instalación, compilación, servidor, claves API ni conexión a internet.

## Cómo abrirla

Haz doble clic en `index.html`. Se abrirá en tu navegador predeterminado.

Funciona en versiones actuales de Chrome, Edge, Firefox y Safari.

## Qué incluye

- **Inicio:** célula eucariota ilustrada en SVG con una lupa que sigue al cursor, resumen del progreso y acceso a las cinco categorías.
- **Flashcards:** 25 tarjetas (cinco por categoría) con giro 3D, ilustración, definición y dato curioso. Permite elegir categoría, activar el orden aleatorio, guardar favoritas y evaluar cada concepto como «Dominado» o «Necesito repasar».
- **Laboratorio celular:** célula animal (14 estructuras) y vegetal (16 estructuras), con función, características, ubicación e importancia de cada una.
- **Favoritos:** las tarjetas guardadas, con su estado de estudio.
- **Estadísticas:** porcentaje de dominio, progreso por categoría, mapa de tarjetas e historial de sesiones.
- **Configuración:** modo claro u oscuro, animaciones y reinicio del progreso con confirmación.

### Atajos de teclado en Flashcards

| Tecla | Acción |
| --- | --- |
| `Espacio` o `Intro` | Girar la tarjeta |
| `←` y `→` | Tarjeta anterior y siguiente |
| `1` | Necesito repasar |
| `2` | Dominado |
| `F` | Guardar en favoritos o quitar |
| `A` | Activar o desactivar el orden aleatorio |

En pantallas táctiles, toca la tarjeta para girarla y desliza a los lados para cambiar.

## Cómo se calcula el progreso

- **Estudiada:** has visto la respuesta de la tarjeta o la has evaluado.
- **Dominada** o **por repasar:** tu última evaluación de esa tarjeta.
- **Porcentaje de dominio:** tarjetas dominadas entre las 25 totales.
- **Sesión completada:** has evaluado todas las tarjetas de la sesión.

Los datos se guardan en `localStorage`, solo en tu navegador. Si borras los datos del sitio o cambias de navegador o dispositivo, el progreso empieza de cero. Si el almacenamiento está bloqueado, la aplicación funciona, pero no recuerda el progreso al cerrarla.

## Estructura del proyecto

```
CellScope/
├── index.html      Estructura de las secciones e iconos
├── styles.css      Temas, componentes y diseño adaptable
├── script.js       Contenido, ilustraciones SVG y lógica
├── assets/
│   ├── logo.svg    Logotipo: una lupa cuya lente es una célula
│   └── favicon.svg Icono de la pestaña
└── README.md
```

Para editar el contenido, busca en `script.js` las listas `CARDS` (tarjetas) y `ORG` (estructuras del laboratorio).

## Publicar en GitHub Pages

Todas las rutas son relativas, así que funciona también dentro de una subcarpeta.

1. Sube estos archivos a la raíz de un repositorio de GitHub.
2. En el repositorio, abre **Settings → Pages**.
3. En **Source**, elige **Deploy from a branch**. Después selecciona la rama `main` y la carpeta `/ (root)`.
4. Guarda y espera a que GitHub muestre la dirección del sitio.

## Notas científicas

Las ilustraciones son esquemas didácticos: los colores y las proporciones no son reales. Por ejemplo, los ribosomas se han ampliado para que se vean.

Algunas fuentes de los datos numéricos:

- Número de células humanas y proporción de glóbulos rojos: Sender, Fuchs y Milo (2016), [PLOS Biology](https://pmc.ncbi.nlm.nih.gov/articles/4991899) y [BioNumbers](https://bionumbers.hms.harvard.edu/bionumber.aspx?id=113005).
- Densidad de cloroplastos en la hoja: [Florida State University](https://micro.magnet.fsu.edu/cells/chloroplasts/chloroplasts.html) y [BioNumbers](https://bionumbers.hms.harvard.edu/bionumber.aspx?id=105591).
- Recambio diario de ATP: [StatPearls](https://www.ncbi.nlm.nih.gov/books/NBK553175/) y [BioNumbers](https://bionumbers.hms.harvard.edu/bionumber.aspx?id=105606).
- Oxígeno producido en el océano: [NOAA](https://oceanservice.noaa.gov/facts/ocean-oxygen.html).
- Renovación del epitelio intestinal: [revisión en PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC9159262).
- Artículo de Lynn Margulis de 1967: [Embryo Project, Arizona State University](https://embryo.asu.edu/pages/origin-mitosing-cells-1967-lynn-sagan).
