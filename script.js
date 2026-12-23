/* ==========================================================================
   CellScope · Lógica de la aplicación (JavaScript sin dependencias)
   1. Contenido: categorías y tarjetas      5. Estado y almacenamiento
   2. Contenido: laboratorio                6. Navegación e inicio
   3. Ilustraciones: células y orgánulos    7. Flashcards
   4. Ilustraciones: tarjetas               8. Laboratorio, favoritos, estadísticas, ajustes
   ========================================================================== */
(function () {
  'use strict';

  /* 1. CONTENIDO: CATEGORÍAS Y TARJETAS =================================== */

  var CATS = [
    { id: 'fundamentos', name: 'Fundamentos de la célula', short: 'Fundamentos', desc: 'Qué es una célula y qué la mantiene viva.', art: 'membrana' },
    { id: 'tipos', name: 'Células procariotas y eucariotas', short: 'Procariotas y eucariotas', desc: 'Los dos grandes modelos de organización celular.', art: 'procariota' },
    { id: 'organulos', name: 'Orgánulos celulares', short: 'Orgánulos', desc: 'Las estructuras que se reparten el trabajo.', art: 'mitocondria' },
    { id: 'animal-vegetal', name: 'Células animales y vegetales', short: 'Animales y vegetales', desc: 'Lo que comparten y lo que las distingue.', art: 'cloroplasto' },
    { id: 'procesos', name: 'Procesos celulares', short: 'Procesos', desc: 'Energía, transporte y división celular.', art: 'mitosis' }
  ];

  var CARDS = [
    /* Fundamentos */
    { id: 'celula', cat: 'fundamentos', term: 'Célula', q: '¿Qué es una célula?',
      def: 'Es la <strong>unidad estructural, funcional y de origen</strong> de todos los seres vivos. Es la porción más pequeña de materia capaz de realizar por sí misma las funciones vitales: nutrición, relación y reproducción.',
      fact: 'El cuerpo de una persona adulta tiene unos 30 billones de células humanas, y la gran mayoría son glóbulos rojos.' },
    { id: 'teoria', cat: 'fundamentos', term: 'Teoría celular', q: '¿Qué postula la teoría celular?',
      def: 'Que todos los seres vivos están formados por <strong>una o más células</strong>, que la célula es su unidad básica de estructura y función, y que <strong>toda célula procede de otra</strong> ya existente. La formularon Schleiden, Schwann y Virchow en el siglo XIX.',
      fact: 'Robert Hooke acuñó la palabra «célula» en 1665 al observar corcho. En realidad, veía las paredes de células ya muertas.' },
    { id: 'membrana', cat: 'fundamentos', term: 'Membrana plasmática', q: '¿Cómo es la membrana plasmática y qué función cumple?',
      def: 'Es una <strong>bicapa de fosfolípidos</strong> con proteínas, glúcidos y, en las células animales, colesterol. Delimita la célula y tiene <strong>permeabilidad selectiva</strong>: regula qué sustancias entran y salen. Su estructura se describe con el modelo de mosaico fluido.',
      fact: 'Mide entre 7 y 8 nanómetros de grosor: harían falta más de 10 000 membranas apiladas para igualar una hoja de papel.' },
    { id: 'citoplasma', cat: 'fundamentos', term: 'Citoplasma', q: '¿Qué es el citoplasma y qué contiene?',
      def: 'En las células eucariotas, es todo lo que hay <strong>entre la membrana plasmática y el núcleo</strong>: el citosol (medio acuoso), el citoesqueleto y los orgánulos. En las procariotas, ocupa todo el interior celular.',
      fact: 'El citosol es agua en torno a un 70 %, pero está tan lleno de proteínas que se comporta de forma parecida a un gel.' },
    { id: 'tamano', cat: 'fundamentos', term: 'Relación superficie/volumen', q: '¿Por qué la mayoría de las células son microscópicas?',
      def: 'Porque al crecer, su <strong>volumen aumenta más rápido que su superficie</strong>. Una célula demasiado grande no tendría suficiente membrana para intercambiar nutrientes y desechos al ritmo que necesita su interior.',
      fact: 'El óvulo humano mide alrededor de 0,1 mm: es una de las pocas células humanas que se distinguen a simple vista.' },

    /* Procariotas y eucariotas */
    { id: 'procariota', cat: 'tipos', term: 'Célula procariota', q: '¿Qué caracteriza a una célula procariota?',
      def: 'Que <strong>no tiene núcleo delimitado por membrana</strong>: su ADN se encuentra en el citoplasma, en una región llamada nucleoide. Carece de orgánulos membranosos como las mitocondrias, pero sí posee ribosomas. Son procariotas las bacterias y las arqueas.',
      fact: 'Los fósiles de procariotas más antiguos que se aceptan de forma general tienen unos 3500 millones de años.' },
    { id: 'eucariota', cat: 'tipos', term: 'Célula eucariota', q: '¿Qué caracteriza a una célula eucariota?',
      def: 'Que su ADN está dentro de un <strong>núcleo rodeado por una envoltura nuclear</strong> y que posee orgánulos membranosos especializados. Suele medir entre 10 y 100 µm. Animales, plantas, hongos y protistas tienen células eucariotas.',
      fact: 'Los glóbulos rojos humanos maduros son una excepción: expulsan el núcleo durante su formación y dejan más espacio a la hemoglobina.' },
    { id: 'nucleoide', cat: 'tipos', term: 'Nucleoide', q: '¿Qué es el nucleoide?',
      def: 'Es la <strong>región del citoplasma procariota</strong> donde se concentra el material genético, por lo general un único cromosoma circular. A diferencia del núcleo, <strong>no está rodeado por ninguna membrana</strong>.',
      fact: 'El ADN de <em>Escherichia coli</em> extendido mide cerca de 1,6 mm: cientos de veces más que la propia bacteria.' },
    { id: 'ribosomas', cat: 'tipos', term: 'Ribosomas 70S y 80S', q: '¿En qué se diferencian los ribosomas procariotas de los eucariotas?',
      def: 'Los procariotas tienen ribosomas <strong>70S</strong> (subunidades 50S y 30S) y los eucariotas, ribosomas <strong>80S</strong> en el citoplasma (60S y 40S), más grandes. Ambos fabrican proteínas. Las mitocondrias y los cloroplastos tienen ribosomas propios, similares a los bacterianos.',
      fact: 'Antibióticos como la tetraciclina aprovechan esta diferencia: bloquean los ribosomas bacterianos y afectan mucho menos a los nuestros.' },
    { id: 'endosimbiosis', cat: 'tipos', term: 'Teoría endosimbiótica', q: '¿Qué explica la teoría endosimbiótica?',
      def: 'Que las <strong>mitocondrias y los cloroplastos</strong> proceden de bacterias que vivían en libertad y fueron incorporadas por una célula hospedadora. La apoyan su doble membrana, su ADN circular propio y sus ribosomas de tipo bacteriano.',
      fact: 'Lynn Margulis la desarrolló en un artículo de 1967 que, según contó, más de una decena de revistas había rechazado.' },

    /* Orgánulos */
    { id: 'nucleo', cat: 'organulos', term: 'Núcleo', q: '¿Cuál es la función del núcleo celular?',
      def: 'Contiene la mayor parte del <strong>ADN</strong> y controla la actividad celular al regular la expresión de los genes. Está rodeado por una <strong>envoltura de doble membrana con poros</strong>. En su interior, el nucléolo produce ARN ribosómico y ensambla subunidades de ribosomas.',
      fact: 'Cada núcleo humano guarda unos 2 metros de ADN en un espacio de apenas unas milésimas de milímetro.' },
    { id: 'mitocondria', cat: 'organulos', term: 'Mitocondria', q: '¿Qué función cumple la mitocondria?',
      def: 'Realiza las etapas aerobias de la <strong>respiración celular</strong> y produce la mayor parte del <strong>ATP</strong> de la célula. Tiene doble membrana: la interna se pliega en crestas que aumentan la superficie disponible para fabricar ATP.',
      fact: 'En los seres humanos, las mitocondrias se heredan casi exclusivamente de la madre, a través del óvulo.' },
    { id: 'reticulo', cat: 'organulos', term: 'Retículo endoplasmático', q: '¿En qué se diferencian el retículo endoplasmático rugoso y el liso?',
      def: 'El <strong>rugoso</strong> lleva ribosomas adheridos y participa en la síntesis, el plegamiento y el transporte de proteínas. El <strong>liso</strong> no tiene ribosomas: sintetiza lípidos, participa en la detoxificación y almacena calcio.',
      fact: 'En las células del hígado, el retículo liso puede ampliarse cuando el organismo debe eliminar ciertos fármacos de forma continuada.' },
    { id: 'golgi', cat: 'organulos', term: 'Aparato de Golgi', q: '¿Qué hace el aparato de Golgi?',
      def: '<strong>Modifica, clasifica y empaqueta</strong> proteínas y lípidos procedentes del retículo endoplasmático, y los envía en vesículas a su destino. Está formado por sacos aplanados y apilados llamados cisternas.',
      fact: 'Camillo Golgi lo describió en 1898, pero muchos científicos dudaron de su existencia hasta que se observó con el microscopio electrónico.' },
    { id: 'lisosoma', cat: 'organulos', term: 'Lisosoma', q: '¿Qué son los lisosomas y para qué sirven?',
      def: 'Son vesículas con <strong>enzimas digestivas</strong> que actúan en un medio ácido (pH cercano a 5). Degradan macromoléculas, partículas captadas del exterior y orgánulos dañados, y permiten reutilizar sus componentes. Son característicos de las células animales.',
      fact: 'Si falta una sola enzima lisosómica, las sustancias sin digerir se acumulan. Así se origina, por ejemplo, la enfermedad de Tay-Sachs.' },

    /* Animales y vegetales */
    { id: 'diferencias', cat: 'animal-vegetal', term: 'Célula animal y célula vegetal', q: '¿Qué estructuras tiene una célula vegetal que no tiene una animal?',
      def: 'La <strong>pared celular</strong> de celulosa, los <strong>cloroplastos</strong> y una gran <strong>vacuola central</strong>. Las células animales, en cambio, tienen centriolos y lisosomas característicos. Ambas comparten núcleo, mitocondrias, ribosomas, retículo y Golgi.',
      fact: 'Las células vegetales también tienen mitocondrias: las plantas hacen la fotosíntesis, pero respiran de día y de noche.' },
    { id: 'cloroplasto', cat: 'animal-vegetal', term: 'Cloroplasto', q: '¿Qué es un cloroplasto y cómo está organizado?',
      def: 'Es el orgánulo donde ocurre la <strong>fotosíntesis</strong> en plantas y algas. Tiene doble envoltura y, dentro, un fluido llamado estroma con <strong>tilacoides</strong> apilados en grana. La clorofila se encuentra en la membrana de los tilacoides.',
      fact: 'Un milímetro cuadrado de hoja puede contener alrededor de medio millón de cloroplastos.' },
    { id: 'pared', cat: 'animal-vegetal', term: 'Pared celular vegetal', q: '¿De qué está hecha la pared celular vegetal y qué función tiene?',
      def: 'Está formada sobre todo por <strong>celulosa</strong>, junto con hemicelulosas y pectinas. Se sitúa por fuera de la membrana plasmática, da <strong>forma, soporte y protección</strong>, y evita que la célula estalle al absorber agua.',
      fact: 'La celulosa es el polímero orgánico más abundante de la Tierra. El algodón es celulosa casi pura.' },
    { id: 'vacuola', cat: 'animal-vegetal', term: 'Vacuola central', q: '¿Para qué sirve la vacuola central de las células vegetales?',
      def: 'Almacena agua, iones, pigmentos y desechos, y mantiene la <strong>presión de turgencia</strong> que da firmeza a la planta. Está delimitada por una membrana, el tonoplasto, y puede ocupar <strong>hasta el 90 % del volumen</strong> de una célula madura.',
      fact: 'Una planta sin riego se marchita porque sus vacuolas pierden agua y la presión de turgencia disminuye.' },
    { id: 'centriolos', cat: 'animal-vegetal', term: 'Centriolos', q: '¿Qué son los centriolos y en qué células se encuentran?',
      def: 'Son dos cilindros formados por <strong>nueve tripletes de microtúbulos</strong>. Se sitúan en el centrosoma, que organiza los microtúbulos en las células animales, y originan la base de cilios y flagelos. Las plantas con flores <strong>carecen de centriolos</strong>.',
      fact: 'Las células de las plantas con flores se dividen sin problemas sin centriolos: organizan el huso mitótico de otra manera.' },

    /* Procesos */
    { id: 'fotosintesis', cat: 'procesos', term: 'Fotosíntesis', q: '¿Qué ocurre durante la fotosíntesis?',
      def: 'La energía de la <strong>luz</strong> se usa para fabricar glucosa a partir de dióxido de carbono y agua, con liberación de oxígeno. Resumen: <strong>6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ + 6 O₂</strong>. Consta de una fase luminosa (tilacoides) y del ciclo de Calvin (estroma).',
      fact: 'Se calcula que cerca de la mitad del oxígeno que se produce en la Tierra procede del océano, sobre todo del fitoplancton.' },
    { id: 'respiracion', cat: 'procesos', term: 'Respiración celular', q: '¿Qué es la respiración celular aerobia?',
      def: 'Es el proceso que <strong>obtiene energía en forma de ATP</strong> al degradar glucosa con oxígeno: <strong>C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + ATP</strong>. Comprende la glucólisis (citosol), el ciclo de Krebs y la cadena respiratoria (mitocondria).',
      fact: 'Tu cuerpo recicla el ATP sin parar: la cantidad que regenera en un día equivale, aproximadamente, a tu propio peso.' },
    { id: 'osmosis', cat: 'procesos', term: 'Ósmosis', q: '¿Qué es la ósmosis?',
      def: 'Es el paso neto de <strong>agua a través de una membrana semipermeable</strong>, desde la zona con menor concentración de solutos hacia la de mayor concentración. Es un transporte pasivo: <strong>no consume ATP</strong>.',
      fact: 'Un glóbulo rojo en agua pura se hincha hasta estallar. Una célula vegetal no lo hace, porque su pared celular la contiene.' },
    { id: 'mitosis', cat: 'procesos', term: 'Mitosis', q: '¿Qué es la mitosis y cuál es su resultado?',
      def: 'Es la división del núcleo que reparte por igual los cromosomas duplicados. Sus fases son profase, metafase, anafase y telofase. Junto con la citocinesis, origina <strong>dos células hijas genéticamente idénticas</strong> a la célula madre, salvo mutaciones.',
      fact: 'El revestimiento interno del intestino delgado se renueva por mitosis aproximadamente cada 3 a 5 días.' },
    { id: 'meiosis', cat: 'procesos', term: 'Meiosis', q: '¿En qué se diferencia la meiosis de la mitosis?',
      def: 'La meiosis consta de <strong>dos divisiones consecutivas</strong> y produce <strong>cuatro células haploides</strong>, genéticamente distintas, con la mitad de cromosomas. En animales origina los gametos. La mitosis produce dos células idénticas con el mismo número de cromosomas.',
      fact: 'Solo por el reparto al azar de sus 23 pares de cromosomas, una persona puede formar más de 8 millones de combinaciones de gametos.' }
  ];
  var CARD = {};
  CARDS.forEach(function (c) { CARD[c.id] = c; });

  /* 2. CONTENIDO: LABORATORIO ============================================= */

  /* Cada estructura tiene los datos comunes; «veg» sustituye lo que cambia en la célula vegetal. */
  var ORG = {
    pared: { name: 'Pared celular',
      fn: 'Da forma, soporte y protección, e impide que la célula estalle al absorber agua.',
      ca: 'Capa rígida pero permeable, formada por fibras de celulosa, hemicelulosas y pectinas.',
      ub: 'Por fuera de la membrana plasmática, en contacto con las células vecinas.',
      im: 'Permite que la planta se mantenga erguida sin necesidad de un esqueleto.' },
    membrana: { name: 'Membrana plasmática',
      fn: 'Delimita la célula y regula el paso de sustancias. También recibe señales del exterior.',
      ca: 'Bicapa de fosfolípidos con proteínas, colesterol y glúcidos. Mide de 7 a 8 nm de grosor.',
      ub: 'Es el límite externo de la célula animal, en contacto con el medio extracelular.',
      im: 'Mantiene un medio interno estable y diferente del exterior.',
      veg: { ca: 'Bicapa de fosfolípidos con proteínas, glúcidos y esteroles vegetales. Mide de 7 a 8 nm de grosor.', ub: 'Justo por dentro de la pared celular, a la que se ajusta cuando la célula está turgente.' } },
    citoplasma: { name: 'Citoplasma',
      fn: 'Alberga los orgánulos y es el lugar donde ocurren numerosas reacciones, como la glucólisis.',
      ca: 'Está formado por el citosol, un medio acuoso con sales y proteínas, el citoesqueleto y los orgánulos.',
      ub: 'Entre la membrana plasmática y la envoltura nuclear.',
      im: 'Permite el transporte de moléculas y la comunicación entre orgánulos.',
      veg: { ub: 'Entre la membrana plasmática y el núcleo. La vacuola central lo empuja hacia la periferia.' } },
    nucleo: { name: 'Núcleo',
      fn: 'Guarda el ADN y controla la actividad celular al regular qué genes se expresan.',
      ca: 'Tiene una envoltura de doble membrana con poros. Dentro, el ADN se asocia a proteínas y forma la cromatina.',
      ub: 'Suele ocupar una posición más o menos central en la célula animal.',
      im: 'Conserva la información genética y permite transmitirla a las células hijas.',
      veg: { ub: 'Desplazado hacia un lado por la gran vacuola central.' } },
    nucleolo: { name: 'Nucléolo',
      fn: 'Sintetiza ARN ribosómico y ensambla las subunidades de los ribosomas.',
      ca: 'Región densa y sin membrana propia. Desaparece temporalmente durante la división celular.',
      ub: 'En el interior del núcleo.',
      im: 'Sin él, la célula no podría renovar los ribosomas que fabrican sus proteínas.' },
    rer: { name: 'Retículo endoplasmático rugoso',
      fn: 'Participa en la síntesis, el plegamiento y el transporte de proteínas de membrana, de secreción y de otros orgánulos.',
      ca: 'Sacos aplanados y conectados, con ribosomas adheridos a su cara externa.',
      ub: 'Alrededor del núcleo. Su membrana es continua con la envoltura nuclear.',
      im: 'Es el punto de partida de las proteínas que la célula exporta o instala en sus membranas.' },
    rel: { name: 'Retículo endoplasmático liso',
      fn: 'Sintetiza lípidos, almacena calcio y participa en la detoxificación de sustancias.',
      ca: 'Red de túbulos sin ribosomas en su superficie.',
      ub: 'En el citoplasma, conectado con el retículo rugoso.',
      im: 'Aporta lípidos para renovar las membranas. Abunda en células del hígado y en las que producen hormonas esteroideas.',
      veg: { im: 'Aporta lípidos para renovar las membranas de la célula y se prolonga por los plasmodesmos hacia las células vecinas.' } },
    ribosomas: { name: 'Ribosomas',
      fn: 'Fabrican proteínas al traducir la información del ARN mensajero.',
      ca: 'Son complejos de ARN ribosómico y proteínas, sin membrana. Los del citoplasma eucariota son 80S.',
      ub: 'Libres en el citosol o adheridos al retículo rugoso. También hay ribosomas propios en las mitocondrias.',
      im: 'Todas las células los necesitan: sin ribosomas no hay síntesis de proteínas.',
      veg: { ub: 'Libres en el citosol o adheridos al retículo rugoso. Mitocondrias y cloroplastos tienen los suyos propios.' } },
    golgi: { name: 'Aparato de Golgi',
      fn: 'Modifica, clasifica y empaqueta proteínas y lípidos, y los envía a su destino en vesículas.',
      ca: 'Pila de sacos aplanados, llamados cisternas, con una cara de entrada (cis) y otra de salida (trans).',
      ub: 'En las células animales, normalmente cerca del núcleo y del centrosoma.',
      im: 'Hace posible la secreción celular y la formación de lisosomas.',
      veg: { ub: 'Repartido por el citoplasma en varias pilas pequeñas, llamadas dictiosomas. Aquí se muestra una.', im: 'Produce hemicelulosas y pectinas para la pared celular.' } },
    vesiculas: { name: 'Vesículas',
      fn: 'Transportan sustancias entre orgánulos y hacia la membrana plasmática.',
      ca: 'Pequeños sacos esféricos rodeados de membrana, que se forman por gemación.',
      ub: 'Por todo el citoplasma, sobre todo alrededor del aparato de Golgi.',
      im: 'Conectan los compartimentos celulares y hacen posible la endocitosis y la exocitosis.',
      veg: { im: 'Conectan los compartimentos celulares y llevan materiales para construir la pared.' } },
    mitocondria: { name: 'Mitocondrias',
      fn: 'Producen la mayor parte del ATP mediante la respiración celular aerobia.',
      ca: 'Tienen doble membrana, crestas en la membrana interna, y ADN y ribosomas propios.',
      ub: 'Dispersas por el citoplasma, en mayor número donde se necesita más energía.',
      im: 'Aportan la energía química que sostiene la mayoría de las actividades de la célula.',
      veg: { im: 'Aportan energía química día y noche. Las células vegetales también respiran.' } },
    cloroplasto: { name: 'Cloroplastos',
      fn: 'Realizan la fotosíntesis: transforman energía luminosa en energía química.',
      ca: 'Tienen doble envoltura, estroma, tilacoides apilados en grana, y ADN y ribosomas propios.',
      ub: 'En el citoplasma de células de las partes verdes, cerca de la periferia. No suelen aparecer en las raíces.',
      im: 'Producen la materia orgánica que alimenta a la planta y a la mayoría de los ecosistemas.' },
    vacuola: { name: 'Vacuola central',
      fn: 'Almacena agua, iones, pigmentos y desechos, y mantiene la presión de turgencia.',
      ca: 'Está rodeada por una membrana llamada tonoplasto. Contiene enzimas que también degradan sustancias.',
      ub: 'En el centro de la célula madura, donde puede ocupar hasta el 90 % del volumen.',
      im: 'Da firmeza a los tejidos y desempeña funciones parecidas a las de los lisosomas animales.' },
    lisosomas: { name: 'Lisosomas',
      fn: 'Digieren macromoléculas, partículas captadas del exterior y orgánulos dañados.',
      ca: 'Vesículas con enzimas hidrolíticas que actúan en un medio ácido, con un pH cercano a 5.',
      ub: 'En el citoplasma de las células animales.',
      im: 'Reciclan componentes y participan en la defensa frente a microorganismos.' },
    peroxisomas: { name: 'Peroxisomas',
      fn: 'Degradan ácidos grasos y sustancias tóxicas mediante reacciones de oxidación.',
      ca: 'Tienen una sola membrana. Su enzima catalasa descompone el peróxido de hidrógeno (H₂O₂).',
      ub: 'Dispersos por el citoplasma.',
      im: 'Protegen a la célula del daño causado por el peróxido de hidrógeno.',
      veg: { fn: 'Oxidan sustancias y participan en la fotorrespiración junto con cloroplastos y mitocondrias.', ub: 'En el citoplasma, a menudo cerca de los cloroplastos.', im: 'Eliminan el peróxido de hidrógeno. En las semillas ayudan a transformar las grasas de reserva en azúcares.' } },
    centriolos: { name: 'Centriolos y centrosoma',
      fn: 'El centrosoma organiza los microtúbulos y el huso mitótico. Los centriolos originan la base de cilios y flagelos.',
      ca: 'Dos cilindros perpendiculares entre sí, cada uno con nueve tripletes de microtúbulos.',
      ub: 'Cerca del núcleo, dentro del centrosoma.',
      im: 'Contribuyen a que los cromosomas se repartan con orden durante la división.' },
    citoesqueleto: { name: 'Citoesqueleto',
      fn: 'Da forma a la célula, sostiene los orgánulos y sirve de vía para el transporte interno.',
      ca: 'Red de proteínas: microfilamentos de actina, filamentos intermedios y microtúbulos.',
      ub: 'Extendido por todo el citoplasma. Los microtúbulos parten sobre todo del centrosoma.',
      im: 'Hace posibles el movimiento, los cambios de forma y la división celular.',
      veg: { ca: 'Red de proteínas formada sobre todo por microfilamentos de actina y microtúbulos.', ub: 'Extendido por el citoplasma. Muchos microtúbulos se disponen bajo la membrana plasmática.', im: 'Orienta la formación de las fibras de celulosa de la pared y mueve los orgánulos.' } },
    plasmodesmos: { name: 'Plasmodesmos',
      fn: 'Comunican células vecinas y permiten el paso de agua, nutrientes y señales.',
      ca: 'Son canales finos revestidos de membrana plasmática que atraviesan la pared celular.',
      ub: 'En la pared celular, entre dos células contiguas.',
      im: 'Permiten que los tejidos vegetales funcionen de forma coordinada.' }
  };

  /* Orden de la lista y punto de enfoque [x, y, radio] de cada estructura en el dibujo. */
  var CELLS = {
    animal: {
      name: 'Célula animal',
      intro: 'Es una célula eucariota sin pared celular ni cloroplastos, de forma variable. Toca una estructura del dibujo o elígela en la lista.',
      only: 'Centriolos y lisosomas característicos.',
      food: 'Heterótrofa: obtiene la materia orgánica del exterior.',
      size: 'Suele medir entre 10 y 30 µm.',
      shape: 'Variable, porque no tiene una pared rígida.',
      focus: { nucleo: [420, 330, 98], nucleolo: [446, 312, 30], rer: [288, 330, 62], rel: [296, 520, 66], ribosomas: [168, 366, 32], golgi: [612, 392, 68], vesiculas: [700, 352, 40], mitocondria: [182, 246, 64], lisosomas: [648, 512, 44], peroxisomas: [292, 142, 48], centriolos: [574, 246, 44], citoesqueleto: [660, 226, 46], citoplasma: [420, 474, 44], membrana: [676, 164, 50] }
    },
    vegetal: {
      name: 'Célula vegetal',
      intro: 'Es una célula eucariota con pared de celulosa, cloroplastos y una gran vacuola. Toca una estructura del dibujo o elígela en la lista.',
      only: 'Pared celular, cloroplastos, vacuola central y plasmodesmos.',
      food: 'Autótrofa: fabrica materia orgánica mediante la fotosíntesis.',
      size: 'Suele medir entre 10 y 100 µm.',
      shape: 'Regular y poliédrica, porque la pared le da rigidez.',
      focus: { pared: [736, 150, 50], plasmodesmos: [748, 244, 30], membrana: [86, 384, 36], cloroplasto: [390, 142, 66], vacuola: [470, 385, 168], nucleo: [204, 210, 76], nucleolo: [190, 196, 22], rer: [283, 258, 48], rel: [148, 338, 44], ribosomas: [596, 196, 28], golgi: [226, 432, 52], vesiculas: [284, 384, 26], mitocondria: [250, 552, 48], peroxisomas: [426, 572, 26], citoesqueleto: [640, 594, 44], citoplasma: [330, 196, 28] }
    }
  };
  function orgInfo(id, type) {
    var o = ORG[id], v = type === 'vegetal' && o.veg || {};
    return { name: o.name, fn: v.fn || o.fn, ca: v.ca || o.ca, ub: v.ub || o.ub, im: v.im || o.im };
  }

  /* 3. ILUSTRACIONES: CÉLULAS Y ORGÁNULOS ================================= */

  var PI = Math.PI, TAU = PI * 2;
  function f(n) { return Math.round(n * 10) / 10; }
  function rad(d) { return d * PI / 180; }
  function rng(a) { /* Generador pseudoaleatorio con semilla: el dibujo siempre sale igual. */
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function spline(p, close) {
    var n = p.length, d = 'M' + f(p[0][0]) + ' ' + f(p[0][1]);
    function g(j) { return close ? p[(j + n) % n] : p[Math.max(0, Math.min(n - 1, j))]; }
    for (var i = 0; i < (close ? n : n - 1); i++) {
      var a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
      d += 'C' + f(b[0] + (c[0] - a[0]) / 6) + ' ' + f(b[1] + (c[1] - a[1]) / 6) + ' ' + f(c[0] - (e[0] - b[0]) / 6) + ' ' + f(c[1] - (e[1] - b[1]) / 6) + ' ' + f(c[0]) + ' ' + f(c[1]);
    }
    return d + (close ? 'Z' : '');
  }
  function polar(cx, cy, fn, n) {
    var p = [];
    for (var i = 0; i < n; i++) { var t = i / n * TAU, r = fn(t); p.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]); }
    return spline(p, true);
  }
  function superE(a, b, n) {
    return function (t) { return Math.pow(Math.pow(Math.abs(Math.cos(t)) / a, n) + Math.pow(Math.abs(Math.sin(t)) / b, n), -1 / n); };
  }
  function dots(p) { return p.map(function (q) { return 'M' + f(q[0]) + ' ' + f(q[1]) + 'h.01'; }).join(''); }
  function line(d, color, w, extra) { return '<path class="l" d="' + d + '" stroke="' + color + '" stroke-width="' + w + '" ' + (extra || '') + '/>'; }
  function dotPath(p, color, w, extra) { return line(dots(p), color, w, extra); }
  function circ(x, y, r, fill, stroke, w, extra) {
    return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '"' : '') + ' ' + (extra || '') + '/>';
  }
  function tube(d, w, a, c, t) { return line(d, a, w) + line(d, c, w - 2 * (t || 1.8)); } /* compartimento con membrana */
  function place(x, y, rot, s, body) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + (rot || 0) + ') scale(' + (s || 1) + ')">' + body + '</g>'; }
  function drift(i, body) {
    var dx = [4, -3, 3, -4, 2, -3][i % 6], dy = [-4, 4, 3, -3, -5, 2][i % 6];
    return '<g class="dr" style="--dx:' + dx + 'px;--dy:' + dy + 'px;--d:' + (5 + i % 4 * 1.3) + 's;--w:-' + (i * 1.7 % 6).toFixed(1) + 's">' + body + '</g>';
  }
  function org(id, body) { return '<g class="org" data-org="' + id + '">' + body + '</g>'; }
  function tx(x, y, s, cls) { return '<text class="tx ' + (cls || '') + '" x="' + x + '" y="' + y + '">' + s + '</text>'; }
  function arrow(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 6;
    return line('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + 'M' + f(x2 - h * Math.cos(a - .6)) + ' ' + f(y2 - h * Math.sin(a - .6)) + 'L' + x2 + ' ' + y2 + 'L' + f(x2 - h * Math.cos(a + .6)) + ' ' + f(y2 - h * Math.sin(a + .6)), color, w || 2);
  }

  /* --- Orgánulos, centrados en el origen --- */
  function mito() {
    var L = 58, R = 26, l = 52, r = 20.5, x;
    function e(v) { return r * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(v) / l, 2.6)), 1 / 2.6); }
    function crest(v, sgn, dir) {
      var y1 = sgn * e(v - dir * 3.6), y2 = sgn * e(v + dir * 3.6), tip = sgn * -e(v) * .42;
      return 'L' + f(v - dir * 3.6) + ' ' + f(y1) + 'C' + f(v - dir * 1.2) + ' ' + f(y1 * .55) + ' ' + f(v - dir * 3.4) + ' ' + f(tip) + ' ' + f(v) + ' ' + f(tip) + 'C' + f(v + dir * 3.4) + ' ' + f(tip) + ' ' + f(v + dir * 1.2) + ' ' + f(y2 * .55) + ' ' + f(v + dir * 3.6) + ' ' + f(y2);
    }
    var d = 'M' + -l + ' 0', top = [-36, -12, 12, 36], bot = [24, 0, -24];
    for (x = -l + 1; x < l; x++) { if (top.indexOf(x) > -1) d += crest(x, -1, 1); else if (!top.some(function (c) { return Math.abs(c - x) < 4; })) d += 'L' + x + ' ' + f(-e(x)); }
    d += 'L' + l + ' 0';
    for (x = l - 1; x > -l; x--) { if (bot.indexOf(x) > -1) d += crest(x, 1, -1); else if (!bot.some(function (c) { return Math.abs(c - x) < 4; })) d += 'L' + x + ' ' + f(e(x)); }
    d += 'Z';
    return '<ellipse cx="3" cy="6" rx="58" ry="25" fill="var(--shade)"/>' +
      '<path d="' + polar(0, 0, superE(L, R, 2.6), 40) + '" fill="var(--mit-b)" stroke="var(--mit-a)" stroke-width="2.2"/>' +
      '<path d="' + d + '" fill="var(--mit-c)" stroke="var(--mit-a)" stroke-width="1.7" stroke-linejoin="round"/>' +
      dotPath([[-44, 3], [-29, -9], [-19, 7], [-5, -10], [7, 9], [19, -7], [31, 8], [43, -3], [29, -12]], 'var(--mit-a)', 2.2, 'opacity=".7"');
  }
  function chloro() {
    var s = '<ellipse cx="3" cy="6" rx="60" ry="28" fill="var(--shade)"/>' +
      '<path d="' + polar(0, 0, superE(61, 29, 2.2), 40) + '" fill="var(--chl-b)" stroke="var(--chl-a)" stroke-width="2"/>' +
      '<path d="' + polar(0, 0, superE(56.5, 24.5, 2.2), 40) + '" fill="var(--chl-c)" stroke="var(--chl-a)" stroke-width="1.3"/>';
    s += line('M-46 1C-30 6-20-6-10-3S14 8 24 3 40-4 47 1M-38 9C-26 11-18 4-8 7S16-2 38 8M-36-8C-22-12-12-10 0-7S22-13 36-7', 'var(--chl-b)', 1.8);
    [[-34, 5], [-13, 7], [9, 7], [31, 5]].forEach(function (g, i) {
      for (var k = 0; k < g[1]; k++) s += '<rect x="' + (g[0] - 7.5) + '" y="' + f((k - g[1] / 2) * 4.7 + (i % 2 ? 1 : -1)) + '" width="15" height="3.7" rx="1.85" fill="var(--chl-b)" stroke="var(--chl-a)" stroke-width=".9"/>';
    });
    return s + '<ellipse cx="20" cy="15" rx="5" ry="2.8" fill="var(--rib)" opacity=".75"/>';
  }
  function nucleus(cx, cy, r, seed) {
    var R = rng(seed || 3), s = circ(cx + 4, cy + 7, r + 3, 'var(--shade)') + circ(cx, cy, r, 'url(#g-nuc)'), i, k, d = '';
    for (i = 0; i < 13; i++) {
      var a = R() * TAU, q = Math.sqrt(R()) * r * .74, x = cx + q * Math.cos(a), y = cy + q * Math.sin(a), h = R() * TAU, p = [[x, y]];
      for (k = 0; k < 6; k++) {
        h += (R() - .5) * 2.3; x += Math.cos(h) * r * .13; y += Math.sin(h) * r * .13;
        var m = Math.hypot(x - cx, y - cy), lim = r * .82;
        if (m > lim) { x = cx + (x - cx) * lim / m; y = cy + (y - cy) * lim / m; h += 1.6; }
        p.push([x, y]);
      }
      d += spline(p);
    }
    s += line(d, 'var(--nuc-b)', r * .045, 'opacity=".62"');
    var n = 16, arcs = '', gap = 5.2 / r, pores = [];
    for (i = 0; i < n; i++) {
      var a0 = i / n * TAU + gap, a1 = (i + 1) / n * TAU - gap;
      arcs += 'M' + f(cx + r * Math.cos(a0)) + ' ' + f(cy + r * Math.sin(a0)) + 'A' + r + ' ' + r + ' 0 0 1 ' + f(cx + r * Math.cos(a1)) + ' ' + f(cy + r * Math.sin(a1));
      pores.push([cx + r * Math.cos(i / n * TAU), cy + r * Math.sin(i / n * TAU)]);
    }
    return s + tube(arcs, 7.4, 'var(--nuc-a)', 'var(--nuc-c)', 1.7) + dotPath(pores, 'var(--gol-a)', 3);
  }
  function nucleolus(x, y, r) {
    var R = rng(11), p = [];
    for (var i = 0; i < 16; i++) { var a = R() * TAU, q = Math.sqrt(R()) * r * .7; p.push([x + q * Math.cos(a), y + q * Math.sin(a)]); }
    return '<path d="' + polar(x, y, function (t) { return r * (1 + .07 * Math.sin(3 * t) + .04 * Math.sin(5 * t + 1)); }, 20) + '" fill="var(--nlo)" stroke="var(--nuc-a)" stroke-width="1.4"/>' + dotPath(p, 'var(--nuc-a)', r * .13, 'opacity=".8"');
  }
  function rer(cx, cy, r0, n, gap, a0, a1, w) {
    var p = [], rib = [], i, k, m = 22;
    for (i = 0; i < n; i++) {
      for (k = 0; k <= m; k++) {
        var u = i % 2 ? 1 - k / m : k / m, a = rad(a0 + i * 3 + (a1 - a0 - i * 7) * u), r = r0 + i * gap + 2.6 * Math.sin(a * 6 + i * 1.3);
        p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
        [-1, 1].forEach(function (sg) { var q = r + sg * (w / 2 + 1.7); rib.push([cx + q * Math.cos(a), cy + q * Math.sin(a)]); });
      }
    }
    var d = spline(p);
    return line(d, 'transparent', w + 12) + tube(d, w, 'var(--rer-a)', 'var(--rer-c)', 1.7) + dotPath(rib, 'var(--rib)', 4);
  }
  function rel() {
    var d = 'M-52-34C-30-48-14-20 4-32S40-40 52-22M-52-34C-62-10-34-8-40 14S-20 44 4 36M4-32C-6-12 14-6 6 12S-6 26 4 36M52-22C62 0 34 4 40 22S22 46 4 36M-44-4C-26 4-10-14 6-6S36 6 48 0M-40 14C-24 24-12 8 6 12S28 24 40 22M52-22C66-30 70-18 74-26M-40 14C-56 20-60 32-70 28';
    return line(d, 'transparent', 22) + tube(d, 9.5, 'var(--rel-a)', 'var(--rel-c)', 1.7);
  }
  function golgi() {
    var s = '', hit = '', w = [42, 54, 60, 55, 43];
    w.forEach(function (v, i) {
      var y = (i - 2) * 13.5, d = 'M' + -v + ' ' + (y + 9) + 'Q0 ' + (y - 13) + ' ' + v + ' ' + (y + 9);
      hit += d;
      s += line(d, 'var(--gol-a)', 9.5) + dotPath([[-v, y + 9], [v, y + 9]], 'var(--gol-a)', 14) + line(d, 'var(--gol-c)', 6) + dotPath([[-v, y + 9], [v, y + 9]], 'var(--gol-c)', 10.4);
    });
    return line(hit, 'transparent', 20) + s;
  }
  function vesicle(x, y, r) { return circ(x, y, r, 'var(--gol-c)', 'var(--gol-a)', 2) + circ(x - r * .25, y - r * .25, r * .28, 'var(--gol-a)', '', 0, 'opacity=".7"'); }
  function lyso(x, y, r, seed) {
    var R = rng(seed), s = circ(x + 2, y + 4, r, 'var(--shade)') + circ(x, y, r, 'var(--lys-c)', 'var(--lys-a)', 2.4);
    for (var i = 0; i < 9; i++) { var a = i * 2.4, q = Math.sqrt((i + .4) / 9) * r * .72; s += circ(x + q * Math.cos(a), y + q * Math.sin(a), r * (.08 + R() * .1), i % 3 ? 'var(--lys-b)' : 'var(--lys-a)'); }
    return s;
  }
  function perox(x, y, r) {
    var p = [0, 1, 2, 3, 4, 5].map(function (k) { return f(x + r * .5 * Math.cos(k * PI / 3 + .3)) + ',' + f(y + r * .5 * Math.sin(k * PI / 3 + .3)); }).join(' ');
    return circ(x + 2, y + 3, r, 'var(--shade)') + circ(x, y, r, 'var(--per-c)', 'var(--per-a)', 2.2) + '<polygon points="' + p + '" fill="var(--per-b)" stroke="var(--per-a)" stroke-width="1.2"/>';
  }
  function centriole() { /* corte transversal (9 tripletes) y vista lateral */
    var s = '', k, j, p = [];
    for (k = 0; k < 9; k++) {
      var a = k / 9 * TAU;
      for (j = 0; j < 3; j++) p.push([-15 + (12 + j * 3.3) * Math.cos(a + j * .22), (12 + j * 3.3) * Math.sin(a + j * .22)]);
    }
    s += circ(-15, 0, 21, 'var(--cyt-1)', '', 0, 'opacity=".7"') + dotPath(p, 'var(--cen-a)', 4) + dotPath(p, 'var(--cen-c)', 1.7);
    s += '<g transform="translate(26 4) rotate(12)"><rect x="-12" y="-22" width="24" height="44" rx="5" fill="var(--cen-c)" stroke="var(--cen-a)" stroke-width="1.6"/>' + line('M-7-19V19M-2.500-20V20M2.500-20V20M7-19V19', 'var(--cen-a)', 1.5) + '<ellipse cy="-20" rx="12" ry="4" fill="var(--cen-c)" stroke="var(--cen-a)" stroke-width="1.6"/></g>';
    return '<circle r="44" class="hit-f"/>' + s;
  }
  function lipidMembrane(cx, cy, fn, n, w) {
    function off(k) { return polar(cx, cy, function (t) { return fn(t) + k; }, n); }
    var base = off(0);
    return line(base, 'var(--mem-c)', w + 2) + line(base, 'var(--mem-b)', w - 3, 'stroke-dasharray="1.1 3.400" style="stroke-linecap:butt" opacity=".55"') +
      line(off(w / 2), 'var(--mem-a)', 4.8, 'stroke-dasharray=".01 6"') + line(off(-w / 2), 'var(--mem-a)', 4.8, 'stroke-dasharray=".01 6"') +
      '<path class="hit" d="' + base + '" stroke-width="' + (w + 12) + '"/>';
  }
  function protein(x, y, deg, glyco) {
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(deg) + ')"><ellipse cy="-4.500" rx="11" ry="4.600" fill="var(--rer-a)" stroke="var(--rer-c)" stroke-width="1"/><ellipse cy="4.500" rx="11" ry="4.600" fill="var(--rer-a)" stroke="var(--rer-c)" stroke-width="1"/>' + (glyco ? line('M12-4h7l5-5m-5 5 5 4', 'var(--gol-a)', 2) + dotPath([[25, -10], [25, 1]], 'var(--gol-a)', 5) : '') + '</g>';
  }
  function cluster(R, x, y, r, n) { var p = []; for (var i = 0; i < n; i++) { var a = R() * TAU, q = Math.sqrt(R()) * r; p.push([x + q * Math.cos(a), y + q * Math.sin(a)]); } return p; }
  function riboGroup(R, spots) {
    var p = [], h = '';
    spots.forEach(function (s) { p = p.concat(cluster(R, s[0], s[1], s[2], s[3])); h += '<circle class="hit-f" cx="' + s[0] + '" cy="' + s[1] + '" r="' + (s[2] + 5) + '"/>'; });
    return h + dotPath(p, 'var(--rib)', 4.6);
  }

  function animalR(t) {
    var a = 352, b = 296, e = a * b / Math.hypot(b * Math.cos(t), a * Math.sin(t));
    return e * (1 + .022 * Math.sin(2 * t + .6) + .02 * Math.sin(3 * t + 1.4) + .011 * Math.sin(5 * t));
  }
  function animalCell() {
    var R = rng(21), s = '', i, d = '', fx = 574, fy = 246;
    s += org('citoplasma', '<path d="' + polar(400, 350, animalR, 60) + '" fill="url(#g-cyt)"/>');
    [-172, -140, -108, -76, -48, -20, 8, 36, 64, 92, 118, 146].forEach(function (g, k) {
      var t = rad(g), r = animalR(t) - 16, x = 400 + r * Math.cos(t), y = 350 + r * Math.sin(t), b = k % 2 ? 26 : -26, nx = -(y - fy), ny = x - fx, m = Math.hypot(nx, ny);
      d += spline([[fx, fy], [fx + (x - fx) * .35 + nx / m * b, fy + (y - fy) * .35 + ny / m * b], [fx + (x - fx) * .7 - nx / m * b * .4, fy + (y - fy) * .7 - ny / m * b * .4], [x, y]]);
    });
    var cortex = polar(400, 350, function (t) { return animalR(t) - 17 + 3 * Math.sin(17 * t); }, 130) + polar(400, 350, function (t) { return animalR(t) - 23 + 3 * Math.sin(13 * t + 2); }, 110);
    s += org('citoesqueleto', '<path class="hit" d="' + d + '" stroke-width="14"/>' + line(d, 'var(--csk)', 2.2, 'opacity=".5"') + line(cortex, 'var(--csk)', 1.3, 'opacity=".5"'));
    s += org('ribosomas', riboGroup(R, [[168, 366, 27, 17], [430, 124, 24, 13], [388, 574, 26, 14], [606, 174, 20, 10], [528, 486, 20, 11], [176, 480, 20, 9]]));
    s += org('rel', drift(4, place(296, 520, -8, .92, rel())));
    s += org('rer', rer(420, 330, 115, 4, 17.5, 118, 242, 9.6));
    s += org('nucleo', nucleus(420, 330, 92, 5));
    s += org('nucleolo', nucleolus(446, 312, 24));
    s += org('golgi', drift(1, place(612, 392, 82, 1, golgi())));
    s += org('vesiculas', [[692, 342, 9], [712, 372, 7], [684, 392, 8], [700, 318, 6], [664, 326, 7], [548, 446, 7], [534, 420, 6]].map(function (v, k) { return drift(k, vesicle(v[0], v[1], v[2])); }).join(''));
    s += org('mitocondria', [[182, 246, -42, 1], [500, 128, 5, .95], [462, 546, -7, 1.02], [122, 420, 76, .82], [682, 226, 56, .72]].map(function (v, k) { return drift(k + 2, place(v[0], v[1], v[2], v[3], mito())); }).join(''));
    s += org('lisosomas', drift(3, lyso(640, 504, 24, 4)) + drift(5, lyso(570, 556, 16, 8)) + drift(0, lyso(694, 462, 16, 9)));
    s += org('peroxisomas', drift(2, perox(314, 126, 18)) + drift(4, perox(264, 162, 13)));
    s += org('centriolos', place(574, 246, -10, .95, centriole()));
    var pr = '';
    [-150, -118, -84, -50, -14, 16, 44, 74, 104, 134, 164].forEach(function (g, k) { var t = rad(g), r = animalR(t); pr += protein(400 + r * Math.cos(t), 350 + r * Math.sin(t), g, k % 2 === 0); });
    s += org('membrana', lipidMembrane(400, 350, animalR, 60, 11) + pr);
    return s;
  }

  function plantCell() {
    var R = rng(33), s = '', wallOut = superE(364, 306, 6), wallIn = superE(334, 276, 6), mem = superE(324, 266, 6);
    function wob(fn, k) { return function (t) { return fn(t) * (1 + .006 * Math.sin(3 * t + 1)) + (k || 0); }; }
    var fibres = '';
    [-7, -14, -21].forEach(function (k, i) { fibres += line(polar(400, 350, wob(wallOut, k), 96), 'var(--wal-a)', 1.5, 'stroke-dasharray="' + (30 + i * 9) + ' 7" opacity=".55"'); });
    s += org('pared', '<path fill-rule="evenodd" d="' + polar(400, 350, wob(wallOut), 96) + polar(400, 350, wob(wallIn), 96) + '" fill="var(--wal-c)" stroke="var(--wal-a)" stroke-width="2.6"/>' + fibres);
    s += org('citoplasma', '<path d="' + polar(400, 350, wob(mem), 96) + '" fill="url(#g-cyt)"/>');
    var ck = polar(400, 350, wob(mem, -14), 96) + polar(400, 350, wob(mem, -21), 96) + 'M640 602C600 540 660 470 640 420M330 600C300 560 330 520 296 470M96 300C150 296 160 280 220 300M520 96C540 150 480 170 500 220M690 500C660 480 650 520 600 545';
    s += org('citoesqueleto', '<path class="hit" d="' + ck + '" stroke-width="10"/>' + line(ck, 'var(--csk)', 1.8, 'opacity=".5"'));
    s += org('ribosomas', riboGroup(R, [[596, 196, 22, 14], [330, 540, 20, 11], [648, 528, 20, 11], [130, 420, 16, 8], [482, 192, 18, 9]]));
    s += org('vacuola', '<path d="' + polar(470, 385, function (t) { return superE(172, 148, 2.8)(t) * (1 + .018 * Math.sin(3 * t + .5)); }, 48) + '" fill="url(#g-vac)" stroke="var(--vac-a)" stroke-width="4"/>' +
      line('M340 330C350 290 390 262 440 258', 'var(--vac-a)', 5, 'opacity=".45"') + dotPath(cluster(R, 480, 400, 110, 22), 'var(--vac-a)', 3.4, 'opacity=".5"'));
    s += org('rel', place(148, 338, 6, .62, rel()));
    s += org('rer', rer(204, 210, 82, 3, 13.5, -38, 84, 7.6));
    s += org('nucleo', nucleus(204, 210, 66, 8));
    s += org('nucleolo', nucleolus(190, 196, 17));
    s += org('golgi', drift(1, place(226, 432, 96, .74, golgi())));
    s += org('vesiculas', [[284, 384, 7], [282, 412, 6], [292, 360, 5], [170, 470, 6], [280, 472, 6]].map(function (v) { return vesicle(v[0], v[1], v[2]); }).join(''));
    s += org('cloroplasto', [[390, 142, 3, 1], [650, 148, 24, .86], [682, 372, 90, .98], [534, 576, -3, .98], [124, 520, 72, .86]].map(function (v, k) { return drift(k, place(v[0], v[1], v[2], v[3], chloro())); }).join(''));
    s += org('mitocondria', [[250, 552, 12, .76], [524, 142, -8, .7], [676, 488, 80, .62]].map(function (v, k) { return drift(k + 3, place(v[0], v[1], v[2], v[3], mito())); }).join(''));
    s += org('peroxisomas', perox(426, 572, 15) + perox(674, 256, 13));
    s += org('membrana', lipidMembrane(400, 350, wob(mem), 96, 9));
    var pl = '';
    [[748, 244, 0], [748, 452, 0], [52, 300, 0], [52, 470, 0], [300, 60, 90], [580, 60, 90], [420, 640, 90], [230, 640, 90]].forEach(function (p) {
      pl += place(p[0], p[1], p[2], 1, '<rect x="-26" y="-11" width="52" height="22" class="hit-f"/><rect x="-19" y="-6" width="38" height="12" fill="var(--cyt-1)"/>' + line('M-19-6.500H19M-19 6.500H19', 'var(--mem-a)', 3) + line('M-19 0H19', 'var(--rel-a)', 2.2));
    });
    return s + org('plasmodesmos', pl);
  }
  var cellCache = {};
  function cellBody(type) { return cellCache[type] || (cellCache[type] = type === 'vegetal' ? plantCell() : animalCell()); }
  /* Devuelve la célula completa o un recorte (viewBox). «focus» destaca una sola estructura. */
  function cellSVG(type, opt) {
    opt = opt || {};
    var body = cellBody(type);
    if (opt.focus) body = body.replace('class="org" data-org="' + opt.focus + '"', 'class="org on" data-org="' + opt.focus + '"');
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + (opt.box || '0 0 800 700') + '" class="' + (opt.cls || '') + (opt.focus ? ' has-sel' : '') + '" ' + (opt.attr || 'aria-hidden="true"') + '>' + body + (opt.after || '') + '</svg>';
  }

  /* 4. ILUSTRACIONES: TARJETAS ============================================ */

  function blob(cx, cy, rx, ry, seed) {
    var R = rng(seed), p1 = R() * 6, p2 = R() * 6;
    return polar(cx, cy, function (t) { return rx * ry / Math.hypot(ry * Math.cos(t), rx * Math.sin(t)) * (1 + .03 * Math.sin(2 * t + p1) + .025 * Math.sin(3 * t + p2)); }, 28);
  }
  function miniCell(cx, cy, rx, ry, seed, noNuc) {
    return '<path d="' + blob(cx, cy, rx, ry, seed) + '" fill="url(#g-cyt)" stroke="var(--mem-b)" stroke-width="3"/>' + (noNuc ? '' : circ(cx, cy, Math.min(rx, ry) * .4, 'url(#g-nuc)', 'var(--nuc-a)', 2) + circ(cx + ry * .1, cy - ry * .08, ry * .12, 'var(--nlo)'));
  }
  function bacterium(focus) {
    function g(id, b) { return '<g' + (focus && focus !== id ? ' opacity=".28"' : '') + '>' + b + '</g>'; }
    var R = rng(9), i, pili = '', s = '';
    for (i = 0; i < 12; i++) { pili += 'M' + (-66 + i * 12) + ' -40l' + f((R() - .5) * 8) + ' -13M' + (-66 + i * 12) + ' 40l' + f((R() - .5) * 8) + ' 13'; }
    s += g('x', line(pili, 'var(--mem-b)', 1.8) + line('M92 4C112-18 122 26 142 4S166-14 180 2', 'var(--mem-a)', 3) +
      '<rect x="-98" y="-42" width="196" height="84" rx="42" fill="var(--mem-c)" opacity=".75"/>' +
      '<rect x="-92" y="-36" width="184" height="72" rx="36" fill="var(--wal-c)" stroke="var(--wal-a)" stroke-width="2.4"/>' +
      '<rect x="-86.500" y="-30.500" width="173" height="61" rx="30" fill="url(#g-cyt)" stroke="var(--mem-a)" stroke-width="2"/>');
    var ribs = [];
    for (i = 0; i < 46; i++) { var x = (R() - .5) * 150, y = (R() - .5) * 46; if (Math.hypot(x / 54, y / 19) > 1.05 && Math.hypot(x / 78, y / 27) < 1) ribs.push([x, y]); }
    s += g('x', dotPath(ribs, 'var(--rib)', 3.6) + circ(-64, 8, 6, 'none', 'var(--nuc-a)', 2) + circ(64, -9, 5, 'none', 'var(--nuc-a)', 2));
    var p = [];
    for (i = 0; i < 64; i++) { var t = i / 64 * TAU, r = 1 + .38 * Math.sin(9 * t); p.push([36 * r * Math.cos(t), 13.5 * r * Math.sin(t) + 3 * Math.sin(5 * t)]); }
    return s + g('nucleoide', line(spline(p, true), 'var(--nuc-a)', 2.6));
  }
  function bilayer(y, x0, x1, gap, skip) {
    var s = '', heads = [], d = '';
    for (var x = x0; x <= x1; x += gap) {
      if (skip && skip.some(function (k) { return Math.abs(k[0] - x) < k[1]; })) continue;
      heads.push([x, y - 27], [x, y + 27]);
      d += 'M' + (x - 2.4) + ' ' + (y - 22) + 'q-2 9 .6 19M' + (x + 2.4) + ' ' + (y - 22) + 'q2.400 9 0 19M' + (x - 2.4) + ' ' + (y + 22) + 'q2-9 .400-19M' + (x + 2.4) + ' ' + (y + 22) + 'q-2.400-9 0-19';
    }
    return s + line(d, 'var(--gol-a)', 1.7, 'opacity=".85"') + dotPath(heads, 'var(--mem-c)', gap * .96 + 1.6) + dotPath(heads, 'var(--mem-b)', gap * .96 - 1);
  }
  function cube(x, y, a, c1, c2, c3) {
    var h = a * .5, w = a * .866;
    function pg(p, c) { return '<polygon points="' + p.map(function (q) { return f(q[0]) + ',' + f(q[1]); }).join(' ') + '" fill="' + c + '" stroke="var(--surface)" stroke-width="1.5" stroke-linejoin="round"/>'; }
    return pg([[x, y - a], [x + w, y - h], [x, y], [x - w, y - h]], c1) + pg([[x - w, y - h], [x, y], [x, y + a], [x - w, y + h]], c2) + pg([[x + w, y - h], [x, y], [x, y + a], [x + w, y + h]], c3);
  }
  function chromo(x, y, rot, s, c) { return place(x, y, rot, s, line('M-5-12Q0 0-5 12M5-12Q0 0 5 12', c, 4.6) + circ(0, 0, 2.6, 'var(--halo)')); }
  function chromatid(x, y, rot, s, c, tip) { return place(x, y, rot, s, line('M-8-8Q3 0-8 8', c, 4.6) + (tip ? line('M-8-8Q-4.400-5.800-2.900-3.400', tip, 4.6) : '') + circ(-2.5, 0, 2.4, 'var(--halo)')); }
  function sun(x, y) { var d = ''; for (var i = 0; i < 8; i++) { var a = i * PI / 4; d += 'M' + f(x + 17 * Math.cos(a)) + ' ' + f(y + 17 * Math.sin(a)) + 'L' + f(x + 23 * Math.cos(a)) + ' ' + f(y + 23 * Math.sin(a)); } return circ(x, y, 11, 'var(--gol-a)') + line(d, 'var(--gol-a)', 2.6); }
  function nested(x, y, w, h, type, box, focus) { return cellSVG(type, { box: box, focus: focus, attr: 'x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' }); }

  var ART = {
    celula: function () {
      var s = '', R = rng(5), r, c;
      for (r = -1; r < 5; r++) for (c = -4; c < 9; c++) {
        var x = c * 56 + (r % 2 ? 28 : 0) + 12, y = r * 48 + 18, p = [], hot = r === 1 && c === 2, k;
        for (k = 0; k < 6; k++) p.push([x + 27 * Math.cos(k * PI / 3 + PI / 6), y + 28 * Math.sin(k * PI / 3 + PI / 6)]);
        var ox = (R() - .5) * 10, oy = (R() - .5) * 8;
        s += '<g' + (hot ? '' : ' opacity=".42"') + '><path d="' + spline(p, true) + '" fill="' + (hot ? 'var(--mem-c)' : 'url(#g-cyt)') + '" stroke="' + (hot ? 'var(--mem-a)' : 'var(--mem-b)') + '" stroke-width="' + (hot ? 3.4 : 2) + '"/>' + circ(x + ox, y + oy, 8.5, 'var(--nuc-c)', 'var(--nuc-a)', 2) + circ(x + ox + 2, y + oy - 1, 2.6, 'var(--nuc-a)') + '</g>';
      }
      return s;
    },
    teoria: function () {
      return miniCell(56, 90, 36, 34, 2) + arrow(100, 90, 120, 90, 'var(--csk)') +
        '<path d="M128 90C128 62 150 54 164 66 172 73 180 73 188 66 202 54 224 62 224 90S202 126 188 114C180 107 172 107 164 114 150 126 128 118 128 90Z" fill="url(#g-cyt)" stroke="var(--mem-b)" stroke-width="3"/>' + circ(152, 90, 12, 'url(#g-nuc)', 'var(--nuc-a)', 2) + circ(200, 90, 12, 'url(#g-nuc)', 'var(--nuc-a)', 2) +
        arrow(232, 90, 250, 90, 'var(--csk)') + miniCell(284, 52, 27, 26, 4) + miniCell(284, 128, 27, 26, 6);
    },
    membrana: function () {
      return bilayer(98, -142.8, 452.4, 12.4, [[96, 20], [222, 17]]) +
        '<path d="M80 62C74 80 82 98 78 134 84 142 92 140 93 130 89 110 89 84 93 66 90 56 83 56 80 62Z" fill="var(--rer-c)" stroke="var(--rer-a)" stroke-width="2.400"/><path d="M112 62C118 80 110 98 114 134 108 142 100 140 99 130 103 110 103 84 99 66 102 56 109 56 112 62Z" fill="var(--rer-c)" stroke="var(--rer-a)" stroke-width="2.400"/>' +
        '<path d="M208 66C204 100 206 118 212 136 220 142 228 140 233 134 240 116 238 90 234 64 226 56 214 57 208 66Z" fill="var(--nuc-c)" stroke="var(--nuc-a)" stroke-width="2.400"/>' +
        line('M220 58V42L208 30M220 42l13-11', 'var(--gol-a)', 2.4) + dotPath([[220, 43], [207, 29], [234, 30]], 'var(--gol-a)', 10) +
        dotPath([[96, 24], [96, 42], [96, 96], [96, 152]], 'var(--mit-b)', 8) + arrow(96, 106, 96, 128, 'var(--mit-a)', 1.8);
    },
    citoplasma: function () { return nested(-120, 0, 560, 180, 'animal', '-7 330 735 236'); },
    tamano: function () {
      var s = cube(82, 82, 46, 'var(--mem-a)', 'var(--mem-b)', 'var(--mem-c)'), a = 17, k = 31;
      [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]].forEach(function (p) {
        s += cube(230 + (p[0] - p[1]) * k * .866, 84 + (p[0] + p[1]) * k * .5 - p[2] * k, a, 'var(--nuc-a)', 'var(--nuc-b)', 'var(--nuc-c)');
      });
      return s + arrow(142, 84, 168, 84, 'var(--csk)') + tx(82, 162, 'Superficie/volumen = 3') + tx(236, 162, 'Superficie/volumen = 6');
    },
    procariota: function () { return place(136, 90, -5, 1.12, bacterium()); },
    eucariota: function () { return nested(46, 2, 228, 176, 'animal'); },
    nucleoide: function () { return place(148, 90, -5, 1.4, bacterium('nucleoide')); },
    ribosomas: function () {
      function rb(x, y, s, a, c, big, small, name) {
        return line('M' + (x - 62) + ' ' + (y + 13 * s) + 'c20-8 30 6 62 0s42-6 62 1', 'var(--gol-a)', 2.6) +
          place(x, y, 0, s, '<path d="M-32 8C-40-14-26-40-6-42 4-52 18-42 26-34 40-26 38-4 32 8 14 15-14 15-32 8Z" fill="' + c + '" stroke="' + a + '" stroke-width="2.600"/><path d="M-28 18C-12 24 12 24 29 17 34 28 22 40 4 39-14 41-32 34-28 18Z" fill="' + c + '" stroke="' + a + '" stroke-width="2.600"/>') +
          tx(x, y - 10 * s, big, 'sm') + tx(x, y + 33 * s, small, 'sm') + tx(x, 170, name);
      }
      return rb(88, 84, 1.1, 'var(--mem-a)', 'var(--mem-c)', '50S', '30S', '70S') + rb(232, 78, 1.42, 'var(--nuc-a)', 'var(--nuc-c)', '60S', '40S', '80S');
    },
    endosimbiosis: function () {
      return '<path d="M20 90C16 44 58 22 96 30 118 36 128 48 126 62 118 74 88 66 84 90S118 106 126 118C130 134 112 150 90 152 50 158 22 132 20 90Z" fill="url(#g-cyt)" stroke="var(--mem-b)" stroke-width="3"/>' + circ(52, 88, 17, 'url(#g-nuc)', 'var(--nuc-a)', 2.2) +
        place(119, 90, 0, .27, bacterium()) + arrow(178, 90, 196, 90, 'var(--csk)') +
        miniCell(258, 90, 56, 66, 4, true) + circ(238, 66, 18, 'url(#g-nuc)', 'var(--nuc-a)', 2.2) + place(266, 112, -14, .56, mito());
    },
    nucleo: function () { return rer(150, 96, 82, 3, 16, 128, 232, 9) + nucleus(150, 94, 68, 5) + nucleolus(168, 82, 18) + riboGroup(rng(4), [[262, 60, 24, 10], [270, 126, 26, 11]]); },
    mitocondria: function () { return place(160, 88, -7, 2.35, mito()); },
    reticulo: function () { return nested(-120, 0, 560, 180, 'animal', '46 390 577.5 186').replace(/data-org="(rer|rel)"/g, 'data-org="$1" style="opacity:1"').replace('class=""', 'class="has-sel"') + tx(226, 60, 'Rugoso') + tx(46, 160, 'Liso'); },
    golgi: function () { return place(156, 86, 0, 1.75, golgi()) + [[42, 58, 8], [30, 88, 6], [52, 118, 7], [272, 60, 7], [288, 96, 9], [266, 132, 8], [160, 158, 7], [196, 160, 6], [118, 162, 6]].map(function (v) { return vesicle(v[0], v[1], v[2]); }).join(''); },
    lisosoma: function () {
      return lyso(206, 90, 60, 4) + circ(66, 90, 34, 'var(--cyt-1)', 'var(--mem-b)', 3) + place(61, 92, -20, .185, bacterium()) + arrow(110, 90, 134, 90, 'var(--csk)', 2.4) + dotPath([[286, 60], [296, 88], [288, 118], [304, 106], [302, 70]], 'var(--lys-a)', 5) ;
    },
    diferencias: function () { return nested(4, 14, 150, 134, 'animal') + nested(166, 14, 150, 134, 'vegetal') + tx(79, 168, 'Animal') + tx(241, 168, 'Vegetal'); },
    cloroplasto: function () { return place(160, 88, -5, 2.3, chloro()); },
    pared: function () {
      var s = '<rect x="-140" width="600" height="122" fill="var(--wal-c)"/>', x, y, d = '';
      for (y = 6; y < 44; y += 9) d += 'M-168 ' + y + 'q41 5 82 0t82 0 82 0 82 0 82 0 82 0 82 0 82 0';
      s += line(d, 'var(--wal-a)', 4); d = '';
      for (x = -170; x < 470; x += 13) d += 'M' + x + ' 80l34-32';
      s += line(d, 'var(--wal-b)', 4.4); d = '';
      for (y = 86; y < 120; y += 9) d += 'M-168 ' + y + 'q41-5 82 0t82 0 82 0 82 0 82 0 82 0 82 0 82 0';
      return s + line(d, 'var(--wal-a)', 4) + '<g transform="translate(0 74) scale(1 .8)">' + bilayer(90, -143.4, 466.6, 10.6) + '</g>';
    },
    vacuola: function () { return nested(60, 2, 200, 176, 'vegetal', '0 0 800 700', 'vacuola'); },
    centriolos: function () { return place(146, 92, -6, 1.95, centriole()); },
    fotosintesis: function () {
      return sun(40, 36) + line('M66 48L98 66M58 60L90 80', 'var(--gol-a)', 2.4, 'stroke-dasharray="5 5"') + place(160, 92, -4, 1.18, chloro()) +
        tx(40, 78, 'Luz') + tx(38, 116, 'CO₂') + arrow(58, 112, 86, 106, 'var(--csk)') + tx(38, 148, 'H₂O') + arrow(58, 142, 96, 122, 'var(--csk)') +
        arrow(230, 76, 256, 62, 'var(--chl-a)') + tx(276, 62, 'O₂') + arrow(230, 108, 252, 118, 'var(--chl-a)') + tx(280, 126, 'Glucosa');
    },
    respiracion: function () {
      return place(160, 90, -4, 1.2, mito()) + tx(42, 62, 'Glucosa*') + arrow(68, 64, 92, 74, 'var(--csk)') + tx(42, 122, 'O₂') + arrow(58, 116, 88, 106, 'var(--csk)') +
        arrow(230, 76, 254, 60, 'var(--mit-a)') + tx(278, 58, 'CO₂') + arrow(232, 92, 256, 92, 'var(--mit-a)') + tx(280, 96, 'H₂O') + arrow(228, 108, 252, 124, 'var(--gol-a)', 2.8) + tx(276, 134, 'ATP') + tx(160, 168, '* Entra como piruvato, tras la glucólisis', 'sm');
    },
    osmosis: function () {
      var R = rng(12), l = [[72, 92], [112, 128], [132, 84]], r = [], i;
      for (i = 0; i < 20; i++) r.push([178 + (i % 5) * 21 + (R() - .5) * 8, 60 + Math.floor(i / 5) * 24 + (R() - .5) * 8]);
      return '<path d="M44 72H160V146H56Q44 146 44 134Z" fill="var(--vac-c)"/><path d="M160 44H276V134Q276 146 264 146H160Z" fill="var(--vac-c)"/>' + line('M44 72H160M160 44H276', 'var(--vac-a)', 2.6) +
        line('M44 22V134Q44 146 56 146H264Q276 146 276 134V22', 'var(--csk)', 3) + line('M160 24V144', 'var(--mem-a)', 4.4, 'stroke-dasharray="7 8"') + dotPath(l.concat(r), 'var(--mit-b)', 9) +
        arrow(142, 106, 174, 106, 'var(--rib)', 3) + tx(102, 166, 'Menos soluto') + tx(218, 166, 'Más soluto');
    },
    mitosis: function () {
      var a = 'var(--mem-a)', b = 'var(--nuc-a)', s = '';
      function cell(x) { return circ(x, 80, 34, 'url(#g-cyt)', 'var(--mem-b)', 2.6); }
      function sp(x, d) { return line('M' + (x - 30) + ' 80Q' + x + ' ' + (80 - d) + ' ' + (x + 30) + ' 80Q' + x + ' ' + (80 + d) + ' ' + (x - 30) + ' 80M' + (x - 30) + ' 80H' + (x + 30), 'var(--csk)', 1.2, 'opacity=".8"'); }
      s += cell(42) + circ(42, 80, 23, 'none', 'var(--nuc-a)', 1.8, 'stroke-dasharray="5 5" opacity=".7"') + chromo(34, 73, 30, .62, a) + chromo(50, 74, -24, .62, b) + chromo(36, 90, 80, .5, b) + chromo(50, 90, 10, .5, a);
      s += cell(121) + sp(121, 46) + chromo(121, 59, 0, .55, a) + chromo(121, 73, 0, .55, b) + chromo(121, 87, 0, .5, a) + chromo(121, 101, 0, .5, b);
      s += cell(200) + sp(200, 46);
      [[66, a], [76, b], [86, a], [96, b]].forEach(function (c) { s += chromatid(188, c[0], 180, .52, c[1]) + chromatid(212, c[0], 0, .52, c[1]); });
      s += '<path d="M244 80C244 58 260 52 270 60 277 66 281 66 288 60 298 52 314 58 314 80S298 108 288 100C281 94 277 94 270 100 260 108 244 102 244 80Z" fill="url(#g-cyt)" stroke="var(--mem-b)" stroke-width="2.600"/>';
      [[261], [297]].forEach(function (c) { s += circ(c[0], 80, 11, 'var(--nuc-c)', b, 1.8) + line('M' + (c[0] - 5) + ' 77q4-4 9 0M' + (c[0] - 5) + ' 84q5 3 9-1', a, 2); });
      return s + tx(42, 140, 'Profase', 'sm') + tx(121, 140, 'Metafase', 'sm') + tx(200, 140, 'Anafase', 'sm') + tx(279, 140, 'Telofase', 'sm');
    },
    meiosis: function () {
      var a = 'var(--mem-a)', b = 'var(--nuc-a)', s = '';
      function c(x, y, r) { return circ(x, y, r, 'url(#g-cyt)', 'var(--mem-b)', 2.6); }
      s += c(50, 84, 38) + chromo(38, 74, 0, .85, a) + chromo(54, 74, 0, .85, b) + chromo(46, 101, 0, .5, a) + chromo(60, 101, 0, .5, b);
      s += arrow(94, 72, 116, 58, 'var(--csk)') + arrow(94, 96, 116, 110, 'var(--csk)');
      s += c(150, 46, 27) + chromo(143, 45, 0, .8, a) + chromo(160, 47, 0, .5, b) + c(150, 122, 27) + chromo(143, 121, 0, .8, b) + chromo(160, 123, 0, .5, a);
      [[22, a, b, ''], [63, a, b, b], [107, b, a, a], [148, b, a, '']].forEach(function (g, i) {
        s += arrow(182, i < 2 ? 40 + i * 12 : 116 + (i - 2) * 12, 214, g[0], 'var(--csk)', 1.8) + c(242, g[0], 18) + chromatid(238, g[0], 0, .66, g[1], g[3]) + chromatid(253, g[0], 0, .42, g[2]);
      });
      return s + tx(50, 142, '2n', '') + tx(150, 88, 'n', '') + tx(276, 89, 'n', '');
    }
  };
  var artCache = {};
  function art(id) {
    return artCache[id] || (artCache[id] = '<svg class="art" viewBox="0 0 320 180" aria-hidden="true">' + ART[id]() + '</svg>');
  }

  /* 5. ESTADO Y ALMACENAMIENTO ============================================ */

  var KEY = 'cellscope:v1', storageOK = true;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function icon(n) { return '<svg class="ico" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

  function load() {
    var raw = null, s = { prefs: {}, cards: {}, favs: [], sessions: [], session: null };
    try { localStorage.setItem(KEY + ':test', '1'); localStorage.removeItem(KEY + ':test'); raw = localStorage.getItem(KEY); } catch (e) { storageOK = false; }
    try { raw = JSON.parse(raw) || {}; } catch (e) { raw = {}; }
    /* Solo se aceptan datos con la forma esperada: así un guardado dañado no rompe la aplicación. */
    if (raw.prefs && typeof raw.prefs === 'object') {
      if (raw.prefs.theme === 'light' || raw.prefs.theme === 'dark') s.prefs.theme = raw.prefs.theme;
      ['motion', 'shuffle'].forEach(function (k) { if (typeof raw.prefs[k] === 'boolean') s.prefs[k] = raw.prefs[k]; });
    }
    CARDS.forEach(function (c) {
      var v = raw.cards && raw.cards[c.id];
      if (v && typeof v === 'object') s.cards[c.id] = { status: v.status === 'mastered' || v.status === 'review' ? v.status : null };
    });
    if (Array.isArray(raw.favs)) s.favs = raw.favs.filter(function (id, i, a) { return typeof id === 'string' && own(CARD, id) && a.indexOf(id) === i; });
    if (Array.isArray(raw.sessions)) s.sessions = raw.sessions.filter(function (x) { return x && isFinite(x.t) && isFinite(x.total) && isFinite(x.mastered) && typeof x.name === 'string'; }).slice(0, 20);
    var q = raw.session;
    if (q && Array.isArray(q.ids) && q.ids.length && q.ids.every(function (id) { return own(CARD, id); }) && typeof q.deck === 'string' && deckName(q.deck)) {
      s.session = { deck: q.deck, ids: q.ids, idx: Math.max(0, Math.min(q.ids.length - 1, q.idx | 0)), rated: {}, done: !!q.done };
      q.ids.forEach(function (id) { var r = q.rated && q.rated[id]; if (r === 'mastered' || r === 'review') s.session.rated[id] = r; });
    }
    return s;
  }
  function save() {
    if (!storageOK) return;
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { storageOK = false; }
  }

  var EXTRA = { all: 'Todas', favs: 'Favoritas', review: 'Por repasar' };
  function cat(id) { return CATS.filter(function (c) { return c.id === id; })[0]; }
  function deckName(d) { return own(EXTRA, d) ? EXTRA[d] : (cat(d) || {}).name; }
  function status(id) { var c = S.cards[id]; return !c ? 'none' : c.status || 'seen'; }
  function isFav(id) { return S.favs.indexOf(id) > -1; }
  function count(list) {
    var n = { mastered: 0, review: 0, seen: 0, none: 0, total: list.length };
    list.forEach(function (c) { n[status(c.id)]++; });
    n.studied = n.total - n.none;
    return n;
  }
  function byCat(id) { return CARDS.filter(function (c) { return c.cat === id; }); }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function motion() { return document.documentElement.dataset.motion !== 'off'; }
  var STATE = { mastered: ['Dominada', 'check'], review: ['Por repasar', 'repeat'], seen: ['Vista, sin evaluar', 'dot'], none: ['Sin estudiar', 'dot'] };
  function stateTag(id) { var k = status(id); return '<span class="state s-' + k + '">' + icon(STATE[k][1]) + STATE[k][0] + '</span>'; }

  var S = load();

  var toastT;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }
  /* Anima desde cero las barras y los anillos recién insertados. */
  function grow(root) {
    var a = $$('[data-w]', root), b = $$('[data-dash]', root);
    function go() { a.forEach(function (e) { e.style.width = e.dataset.w + '%'; }); b.forEach(function (e) { e.style.strokeDasharray = e.dataset.dash; }); }
    if (!motion()) return go();
    root.getBoundingClientRect();
    setTimeout(go, 40);
  }
  function ring(parts, total, w, inner, label) {
    var r = 50 - w / 2, C = TAU * r, at = 0, live = parts.filter(function (p) { return p.n > 0; }), s = '';
    live.forEach(function (p) {
      var len = p.n / total * C, gap = live.length > 1 || p.n < total ? 1.6 : 0;
      s += '<circle class="arc s-' + p.k + '" cx="50" cy="50" r="' + r + '" stroke-width="' + w + '" transform="rotate(' + (at / C * 360 - 90).toFixed(2) + ' 50 50)" style="stroke-dasharray:0 ' + C.toFixed(1) + '" data-dash="' + Math.max(.5, len - gap).toFixed(2) + ' ' + C.toFixed(1) + '"><title>' + p.t + '</title></circle>';
      at += len;
    });
    return '<svg class="ring" viewBox="0 0 100 100" role="img" aria-label="' + label + '"><circle class="trk" cx="50" cy="50" r="' + r + '" stroke-width="' + w + '"/>' + s + inner + '</svg>';
  }
  function pips(list) { return '<div class="pips" aria-hidden="true">' + list.map(function (c) { return '<i class="s-' + status(c.id) + '"></i>'; }).join('') + '</div>'; }

  /* 6. NAVEGACIÓN E INICIO ================================================ */

  var VIEWS = { inicio: 'Inicio', flashcards: 'Flashcards', laboratorio: 'Laboratorio celular', favoritos: 'Favoritos', estadisticas: 'Estadísticas', configuracion: 'Configuración' };
  var view = '';
  var RENDER = { inicio: renderHome, flashcards: renderStudy, laboratorio: renderLab, favoritos: renderFavs, estadisticas: renderStats, configuracion: renderSettings };

  function route(first) {
    var h = location.hash.slice(1), next = own(VIEWS, h) ? h : 'inicio';
    if (first !== true && next === view) return;
    view = next;
    Object.keys(VIEWS).forEach(function (v) { $('#view-' + v).hidden = v !== view; });
    $$('[data-nav]').forEach(function (a) { if (a.dataset.nav === view) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    document.title = VIEWS[view] + ' · CellScope';
    refresh();
    if (first !== true) { window.scrollTo(0, 0); $('#view-' + view + ' h1').focus({ preventScroll: true }); }
  }
  function go(v) { if (view === v) refresh(); else location.hash = v; }
  function refresh() { renderChrome(); RENDER[view](); tourControl(); }

  function renderChrome() {
    var n = count(CARDS), p = pct(n.mastered, n.total), dark = document.documentElement.dataset.theme === 'dark';
    $('[data-side-pct]').textContent = p + ' %';
    $('[data-side-bar]').style.width = p + '%';
    var fc = $('[data-fav-count]'); fc.hidden = !S.favs.length; fc.textContent = S.favs.length;
    var t = $('[data-theme-toggle]');
    $('use', t).setAttribute('href', dark ? '#i-sun' : '#i-moon');
    $('span', t).textContent = dark ? 'Modo claro' : 'Modo oscuro';
  }

  function sessionActive() { return !!(S.session && !S.session.done && (Object.keys(S.session.rated).length || S.session.idx)); }
  function renderHome() {
    var n = count(CARDS), p = pct(n.mastered, n.total);
    $('#btn-start').textContent = sessionActive() ? 'Continuar estudiando' : 'Comenzar a estudiar';
    $('#home-progress').innerHTML = ring([{ k: 'mastered', n: n.mastered, t: plural(n.mastered, 'dominada', 'dominadas') }], n.total, 9, '<text x="50" y="50" style="font-size:22px">' + p + ' %</text>', p + ' % de dominio') +
      '<div><h2>Tu progreso</h2><p>' + (n.studied
        ? plural(n.studied, 'tarjeta estudiada', 'tarjetas estudiadas') + ' de ' + n.total + '. ' + plural(n.mastered, 'dominada', 'dominadas') + ' y ' + n.review + ' por repasar.'
        : 'Aún no has estudiado ninguna tarjeta. Tu avance aparecerá aquí.') + '</p></div>';
    $('#home-cats').innerHTML = CATS.map(function (c) {
      var l = byCat(c.id), k = count(l);
      return '<button type="button" class="cat" data-start="' + c.id + '" aria-label="Estudiar ' + c.name + '. ' + k.mastered + ' de ' + k.total + ' tarjetas dominadas"><span class="cat-art">' + art(c.art) + '</span><h3>' + c.name + '</h3><p>' + c.desc + '</p>' + pips(l) + '</button>';
    }).join('');
    grow($('#home-progress'));
    if (!$('#scope-cell').firstChild) buildScope();
    layoutLens();
  }

  /* Lupa de la portada: recorre la célula sola y sigue al cursor. */
  var lens = { u: 420, v: 330, i: -1, t: 0, hold: 0 };
  var TOUR = ['nucleo', 'mitocondria', 'rer', 'golgi', 'lisosomas', 'centriolos', 'membrana', 'rel'];
  function buildScope() {
    var ticks = '', i;
    for (i = 0; i < 120; i++) { var a = i / 120 * TAU, r = i % 10 ? 392 : 384; ticks += 'M' + f(400 + r * Math.cos(a)) + ' ' + f(400 + r * Math.sin(a)) + 'L' + f(400 + 398 * Math.cos(a)) + ' ' + f(400 + 398 * Math.sin(a)); }
    $('#scope-ring').innerHTML = '<svg viewBox="0 0 800 800"><g>' + line(ticks, 'var(--line-2)', 2) + '</g></svg>';
    $('#scope-cell').innerHTML = cellSVG('animal', { cls: 'live' });
    $('#lens-img').innerHTML = cellSVG('animal');
    var sc = $('#scope');
    sc.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') pointLens(e); });
    sc.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') lens.hold = Date.now() + 1200; });
    sc.addEventListener('click', function (e) { pointLens(e, true); });
    if (window.ResizeObserver) new ResizeObserver(function () { $('#lens').classList.remove('glide'); layoutLens(); }).observe(sc);
    else window.addEventListener('resize', layoutLens);
    setLens(420, 330, 'nucleo');
  }
  function pointLens(e, glide) {
    var b = $('#scope-cell svg').getBoundingClientRect(), g = e.target.closest && e.target.closest('[data-org]');
    lens.hold = Date.now() + 5000;
    $('#lens').classList.toggle('glide', !!glide);
    setLens(Math.max(30, Math.min(770, (e.clientX - b.left) / b.width * 800)), Math.max(30, Math.min(670, (e.clientY - b.top) / b.height * 700)), g ? g.dataset.org : '');
  }
  function setLens(u, v, id) {
    lens.u = u; lens.v = v;
    var l = $('#lens-label');
    l.textContent = id ? ORG[id].name.replace('Retículo endoplasmático', 'Retículo') : '';
    l.classList.toggle('below', v < 190);
    layoutLens();
  }
  function layoutLens() {
    var el = $('#lens'), sc = $('#scope'), W = sc.clientWidth;
    if (!W || !el) return;
    var D = el.offsetWidth, k = W / 800, Z = 2.1, top = (sc.clientHeight - 700 * k) / 2, im = $('#lens-img');
    im.style.width = W * Z + 'px'; im.style.height = 700 * k * Z + 'px';
    el.style.transform = 'translate(' + f(lens.u * k - D / 2) + 'px,' + f(lens.v * k + top - D / 2) + 'px)';
    im.style.transform = 'translate(' + f(D / 2 - lens.u * k * Z) + 'px,' + f(D / 2 - lens.v * k * Z) + 'px)';
  }
  function tourStep() {
    if (Date.now() < lens.hold || document.hidden) return;
    lens.i = (lens.i + 1) % TOUR.length;
    var id = TOUR[lens.i], p = CELLS.animal.focus[id];
    $('#lens').classList.add('glide');
    setLens(p[0], p[1], id);
  }
  function tourControl() {
    clearInterval(lens.t);
    if (view === 'inicio' && motion()) lens.t = setInterval(tourStep, 3600);
  }

  /* 7. FLASHCARDS ========================================================= */

  var flipped = false, busy = 0;
  function mix(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function natural(ids) { return CARDS.filter(function (c) { return ids.indexOf(c.id) > -1; }).map(function (c) { return c.id; }); }
  function deckIds(d) {
    if (d === 'favs') return natural(S.favs);
    return CARDS.filter(function (c) { return d === 'all' || (d === 'review' ? status(c.id) === 'review' : c.cat === d); }).map(function (c) { return c.id; });
  }
  function start(deck, opt) {
    opt = opt || {};
    var ids = opt.ids || deckIds(deck);
    if (!ids.length) return;
    if (S.prefs.shuffle) ids = mix(ids);
    clearTimeout(busy); busy = 0;
    S.session = { deck: deck, ids: ids, idx: opt.at ? Math.max(0, ids.indexOf(opt.at)) : 0, rated: {}, done: false };
    flipped = false; save();
    if (!opt.stay) go('flashcards');
  }
  function openCard(id, deck) { start(deck || CARD[id].cat, { at: id }); }
  function resumeOr(deck) {
    if (S.session && S.session.deck === deck && !S.session.done) go('flashcards'); else start(deck);
  }

  function renderStudy() {
    if (!S.session) start('all', { stay: true });
    var q = S.session, extra = !cat(q.deck) && q.deck !== 'all' ? [q.deck] : [];
    $('#deck-chips').innerHTML = extra.concat(['all']).concat(CATS.map(function (c) { return c.id; })).map(function (d) {
      return '<button type="button" class="chip" data-deck="' + d + '" aria-pressed="' + (d === q.deck) + '">' + (cat(d) ? cat(d).short : EXTRA[d]) + '</button>';
    }).join('');
    centerChip($('#deck-chips'));
    $('#btn-shuffle').setAttribute('aria-pressed', !!S.prefs.shuffle);
    $('#btn-shuffle').hidden = q.done;
    $('#study').hidden = q.done; $('#results').hidden = !q.done;
    if (q.done) renderResults(); else { flipped = false; drawCard(); }
  }
  function centerChip(box) {
    var on = $('[aria-pressed="true"]', box);
    if (on && box.scrollWidth > box.clientWidth) box.scrollLeft = on.offsetLeft - box.offsetLeft - (box.clientWidth - on.offsetWidth) / 2;
  }

  function drawCard(dir) {
    var q = S.session, c = CARD[q.ids[q.idx]], el = $('#card'), sl = $('#slide');
    flipped = false;
    el.className = 'card no-anim';
    $('#face-front').innerHTML = '<div class="face-art">' + art(c.id) + '</div><h2 tabindex="-1">' + c.q + '</h2><div class="face-foot"><span>' + cat(c.cat).name + '</span><button type="button" class="flip-btn">' + icon('flip') + 'Ver respuesta</button></div>';
    $('#face-back').innerHTML = '<h2 tabindex="-1">' + c.term + '</h2><p class="def">' + c.def + '</p><div class="fact">' + icon('bulb') + '<b>Dato curioso</b><span>' + c.fact + '</span></div><div class="face-foot"><span>' + cat(c.cat).name + '</span><button type="button" class="flip-btn">' + icon('flip') + 'Ver pregunta</button></div>';
    setInert();
    void el.offsetWidth; el.classList.remove('no-anim');
    sl.classList.remove('from-right', 'from-left'); sl.style.transform = '';
    if (dir) { void sl.offsetWidth; sl.classList.add(dir > 0 ? 'from-right' : 'from-left'); }
    drawMeta();
  }
  function setInert() {
    $('#face-front').inert = flipped; $('#face-back').inert = !flipped;
  }
  function drawMeta() {
    var q = S.session, id = q.ids[q.idx], n = Object.keys(q.rated).length, fav = isFav(id), last = q.idx === q.ids.length - 1, sg = $('#segments');
    $('#counter').innerHTML = 'Tarjeta <b>' + (q.idx + 1) + '</b> de ' + q.ids.length;
    sg.innerHTML = q.ids.map(function (k, i) { return '<i class="' + (q.rated[k] ? 's-' + q.rated[k] : '') + (i === q.idx ? ' now' : '') + '"></i>'; }).join('');
    sg.setAttribute('aria-valuemax', q.ids.length); sg.setAttribute('aria-valuenow', n); sg.setAttribute('aria-valuetext', n + ' de ' + q.ids.length + ' evaluadas');
    $('#btn-fav').setAttribute('aria-pressed', fav); $('#btn-fav span').textContent = fav ? 'En favoritos' : 'Guardar en favoritos';
    $('#btn-prev').disabled = q.idx === 0;
    $('#btn-next span').textContent = last ? 'Finalizar' : 'Siguiente';
    $('#btn-review').classList.toggle('on', q.rated[id] === 'review');
    $('#btn-master').classList.toggle('on', q.rated[id] === 'mastered');
  }
  function flip(focus) {
    if (busy) return;
    var id = S.session.ids[S.session.idx];
    flipped = !flipped;
    $('#card').classList.toggle('flipped', flipped);
    setInert();
    if (flipped && !S.cards[id]) { S.cards[id] = { status: null }; save(); renderChrome(); }
    if (focus) $(flipped ? '#face-back h2' : '#face-front h2').focus({ preventScroll: true });
  }
  function move(d) {
    if (busy) return;
    var q = S.session, n = q.idx + d;
    if (n < 0) return;
    if (n >= q.ids.length) return finish();
    q.idx = n; save(); drawCard(d);
  }
  function rate(st) {
    if (busy) return;
    var q = S.session, id = q.ids[q.idx];
    S.cards[id] = { status: st }; q.rated[id] = st; save();
    drawMeta(); renderChrome();
    $('#card').classList.add('rated-' + st);
    busy = setTimeout(function () {
      busy = 0;
      if (S.session !== q || q.done) return;
      if (Object.keys(q.rated).length === q.ids.length || q.idx === q.ids.length - 1) finish();
      else { q.idx++; save(); if (view === 'flashcards') { drawCard(1); $('#face-front h2').focus({ preventScroll: true }); } }
    }, motion() ? 420 : 160);
  }
  function finish() {
    var q = S.session, n = tally(q);
    q.done = true;
    if (!n.left) {
      S.sessions.unshift({ t: Date.now(), name: deckName(q.deck), total: n.total, mastered: n.mastered });
      S.sessions = S.sessions.slice(0, 20);
    }
    save();
    if (view === 'flashcards') { renderStudy(); window.scrollTo(0, 0); $('#results h2').focus({ preventScroll: true }); }
  }
  function tally(q) {
    var n = { total: q.ids.length, mastered: 0, review: 0 };
    q.ids.forEach(function (id) { if (q.rated[id]) n[q.rated[id]]++; });
    n.left = n.total - n.mastered - n.review;
    return n;
  }
  function toggleFav(id) {
    var i = S.favs.indexOf(id);
    if (i > -1) S.favs.splice(i, 1); else S.favs.push(id);
    save(); renderChrome();
    toast(i > -1 ? 'Quitada de favoritos' : 'Guardada en favoritos');
  }
  function toggleShuffle() {
    var q = S.session;
    if (q.done || busy) return;
    S.prefs.shuffle = !S.prefs.shuffle;
    /* Lo ya evaluado queda al principio; solo se reordena lo que falta. */
    var done = q.ids.filter(function (id) { return q.rated[id]; }), rest = q.ids.filter(function (id) { return !q.rated[id]; });
    q.ids = S.prefs.shuffle ? done.concat(mix(rest)) : natural(q.ids);
    var firstLeft = q.ids.findIndex(function (id) { return !q.rated[id]; });
    q.idx = Math.max(0, firstLeft);
    save();
    $('#btn-shuffle').setAttribute('aria-pressed', S.prefs.shuffle);
    drawCard(1);
    toast(S.prefs.shuffle ? 'Orden aleatorio activado' : 'Orden original restablecido');
  }

  function renderResults() {
    var q = S.session, n = tally(q), p = pct(n.mastered, n.total), h, t;
    if (n.left) {
      h = 'Has llegado al final';
      t = 'Quedan ' + plural(n.left, 'tarjeta', 'tarjetas') + ' sin evaluar. Complétalas para registrar la sesión en tus estadísticas.';
      if (n.left === 1) t = 'Queda 1 tarjeta sin evaluar. Complétala para registrar la sesión en tus estadísticas.';
    } else if (p === 100) { h = '¡Excelente! Dominas toda la sesión'; t = 'Has marcado como dominados todos los conceptos. Vuelve dentro de unos días para comprobar que los recuerdas.'; }
    else if (p >= 60) { h = '¡Muy bien! Vas por buen camino'; t = 'Dominas la mayoría de los conceptos. Repasa los que faltan mientras los tienes recientes.'; }
    else if (p > 0) { h = '¡Buen trabajo! Sesión completada'; t = 'Ya sabes qué conceptos reforzar. Un segundo repaso ahora te ayudará a fijarlos.'; }
    else { h = '¡Sesión completada!'; t = 'Identificar lo que aún no dominas es el primer paso para aprenderlo. Empieza por repasar estas tarjetas.'; }
    var rev = q.ids.filter(function (id) { return q.rated[id] === 'review'; }), burst = '';
    if (!n.left && motion() && !q.cheered) {
      for (var i = 0; i < 18; i++) { var a = i / 18 * TAU + Math.random() * .3, r = 130 + Math.random() * 110; burst += '<i style="--x:' + f(r * Math.cos(a)) + 'px;--y:' + f(r * Math.sin(a) * .8) + 'px;--s:' + (9 + i % 4 * 6) + 'px;--w:' + (i % 5 * .06).toFixed(2) + 's;--c:var(--' + ['teal', 'violet', 'blue'][i % 3] + ')"></i>'; }
      q.cheered = true;
    }
    $('#results').innerHTML = '<div class="result"><div class="burst" aria-hidden="true">' + burst + '</div>' +
      ring([{ k: 'mastered', n: n.mastered, t: 'Dominadas: ' + n.mastered }, { k: 'review', n: n.review, t: 'Por repasar: ' + n.review }], n.total, 8, '<text class="big" x="50" y="46" style="font-size:22px">' + p + ' %</text><text class="cap" x="50" y="64" style="font-size:8px">dominado</text>', p + ' % de la sesión dominado') +
      '<h2 tabindex="-1">' + h + '</h2><p>' + t + '</p>' +
      '<div class="result-nums"><span class="state s-mastered">' + icon('check') + plural(n.mastered, 'dominada', 'dominadas') + '</span><span class="state s-review">' + icon('repeat') + n.review + ' por repasar</span>' + (n.left ? '<span class="state">' + icon('dot') + n.left + ' sin evaluar</span>' : '') + '</div>' +
      '<div class="result-actions">' +
      (n.left ? '<button type="button" class="btn btn-primary" data-act="left">Evaluar las que faltan</button>' : rev.length ? '<button type="button" class="btn btn-primary" data-act="review">Repasar ' + plural(rev.length, 'pendiente', 'pendientes') + '</button>' : '') +
      '<button type="button" class="btn" data-act="again">Repetir sesión</button><a class="btn" href="#estadisticas">Ver estadísticas</a></div>' +
      (rev.length ? '<h3 class="section-title" style="margin-top:36px;text-align:left">Conceptos para repasar</h3><ul class="result-list" style="margin-top:0">' + rev.map(function (id) { return '<li><button type="button" data-open="' + id + '"><span>' + CARD[id].term + '</span>' + icon('right') + '</button></li>'; }).join('') + '</ul>' : '') + '</div>';
    grow($('#results'));
  }
  function resultAction(act) {
    var q = S.session;
    if (act === 'left') {
      q.done = false; q.idx = q.ids.findIndex(function (id) { return !q.rated[id]; }); save(); renderStudy();
    } else if (act === 'review') start('review', { ids: natural(q.ids.filter(function (id) { return q.rated[id] === 'review'; })) });
    else start(q.deck, { ids: natural(q.ids) });
    window.scrollTo(0, 0);
    var h = $('#face-front h2'); if (h) h.focus({ preventScroll: true });
  }

  /* Gestos táctiles: arrastre horizontal para cambiar de tarjeta. */
  function initSwipe() {
    var sc = $('#scene'), sl = $('#slide'), p = null, swallow = 0;
    sc.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' && e.isPrimary) p = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0 }; });
    window.addEventListener('pointermove', function (e) {
      if (!p || e.pointerId !== p.id) return;
      p.dx = e.clientX - p.x;
      if (Math.abs(p.dx) > 10 && Math.abs(p.dx) > Math.abs(e.clientY - p.y)) { sl.classList.remove('from-right', 'from-left'); sl.style.transition = 'none'; sl.style.transform = 'translateX(' + f(p.dx * .7) + 'px) rotate(' + f(p.dx * .015) + 'deg)'; }
    });
    function end(e, cancel) {
      if (!p || e.pointerId !== p.id) return;
      var dx = p.dx, dy = e.clientY - p.y; p = null;
      if (Math.abs(dx) > 10) swallow = Date.now() + 350;
      sl.style.transition = motion() ? 'transform .35s var(--ease)' : ''; sl.style.transform = '';
      if (!cancel && Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.2) move(dx < 0 ? 1 : -1);
    }
    window.addEventListener('pointerup', function (e) { end(e); });
    window.addEventListener('pointercancel', function (e) { end(e, true); });
    $('#card').addEventListener('click', function (e) {
      if (Date.now() < swallow) return;
      var sel = window.getSelection && String(window.getSelection());
      if (sel && !e.target.closest('.flip-btn')) return; /* permite seleccionar texto */
      flip(true);
    });
  }

  function onKey(e) {
    if (view !== 'flashcards' || !S.session || S.session.done || e.ctrlKey || e.metaKey || e.altKey || e.repeat && e.key === ' ' || $('#reset-dialog').open) return;
    var k = e.key, ctl = e.target.closest && e.target.closest('button, a, input, select');
    if ((k === ' ' || k === 'Enter') && ctl) return; /* el control enfocado ya responde */
    if (k === 'ArrowRight') move(1);
    else if (k === 'ArrowLeft') move(-1);
    else if (k === ' ' || k === 'Enter') flip(true);
    else if (k === '1') rate('review');
    else if (k === '2') rate('mastered');
    else if (k === 'f' || k === 'F') { toggleFav(S.session.ids[S.session.idx]); drawMeta(); }
    else if (k === 'a' || k === 'A') toggleShuffle();
    else return;
    e.preventDefault();
  }

  /* 8. LABORATORIO, FAVORITOS, ESTADÍSTICAS Y AJUSTES ===================== */

  var lab = { type: 'animal', sel: '' };
  function renderLab() {
    $$('#lab-type button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.cell === lab.type); });
    $('#lab-svg').innerHTML = cellSVG(lab.type, { cls: 'pick', attr: 'role="img" aria-label="' + CELLS[lab.type].name + '. Usa la lista de estructuras para explorarla."', after: '<g id="lab-mark"></g>' });
    $('#lab-chips').innerHTML = Object.keys(ORG).filter(function (id) { return CELLS[lab.type].focus[id]; }).map(function (id) {
      return '<button type="button" class="chip" data-pick="' + id + '" aria-pressed="false">' + ORG[id].name + '</button>';
    }).join('');
    if (lab.sel && !CELLS[lab.type].focus[lab.sel]) lab.sel = '';
    pick(lab.sel);
  }
  function stageName(id) { /* nombre bajo el cursor o, si no hay, el de la estructura elegida */
    var n = ORG[id || lab.sel], h = $('#lab-hover'), t = n ? n.name : '';
    if (h.textContent !== t) h.textContent = t;
  }
  function pick(id) {
    var C = CELLS[lab.type], svg = $('#lab-svg svg'), mark = $('#lab-mark'), pn = $('#lab-panel');
    lab.sel = id;
    stageName();
    svg.classList.toggle('has-sel', !!id);
    $$('.org', svg).forEach(function (g) { g.classList.toggle('on', g.dataset.org === id); });
    $$('#lab-chips .chip').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.pick === id); });
    if (!id) {
      mark.innerHTML = '';
      pn.innerHTML = '<div class="panel-in"><h2>' + C.name + '</h2><p class="intro">' + C.intro + '</p><dl><div><dt>Nutrición</dt><dd>' + C.food + '</dd></div><div><dt>Tamaño</dt><dd>' + C.size + '</dd></div><div><dt>Forma</dt><dd>' + C.shape + '</dd></div><div><dt>Estructuras distintivas</dt><dd>' + C.only + '</dd></div></dl></div>';
      return;
    }
    var o = orgInfo(id, lab.type), p = C.focus[id], x = p[0], y = p[1], r = p[2] + 8;
    mark.innerHTML = '<g class="reticle"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/></g>';
    var z = p[2] * 1.12;
    pn.innerHTML = '<div class="panel-in"><div class="panel-top"><div class="loupe">' + cellSVG(lab.type, { box: [f(x - z), f(y - z), f(2 * z), f(2 * z)].join(' ') }) + '</div><div><h2>' + o.name + '</h2><p>' + C.name + '</p></div></div><dl>' +
      [['Función', o.fn], ['Características', o.ca], ['Ubicación', o.ub], ['Importancia para la célula', o.im]].map(function (d) { return '<div><dt>' + d[0] + '</dt><dd>' + d[1] + '</dd></div>'; }).join('') + '</dl></div>';
    centerChip($('#lab-chips'));
  }

  function renderFavs() {
    var ids = natural(S.favs);
    $('#btn-study-favs').hidden = !ids.length;
    $('#favs').innerHTML = ids.length ? '<div class="fav-grid">' + ids.map(function (id) {
      var c = CARD[id];
      return '<article class="fav"><button type="button" class="fav-open" data-fav-open="' + id + '" aria-label="Estudiar ' + c.term + '"><span class="cat-art">' + art(id) + '</span><strong>' + c.term + '</strong><small>' + cat(c.cat).name + '</small>' + stateTag(id) + '</button><button type="button" class="icon-btn is-on" data-unfav="' + id + '" aria-label="Quitar ' + c.term + ' de favoritos">' + icon('star') + '</button></article>';
    }).join('') + '</div>' : '<div class="empty">' + art('lisosoma') + '<h2>Aún no tienes favoritas</h2><p>Guarda las tarjetas que quieras tener a mano con el botón «Guardar en favoritos» mientras estudias.</p><button type="button" class="btn btn-primary" data-start="all">Ir a las flashcards</button></div>';
  }

  function renderStats() {
    var n = count(CARDS), p = pct(n.mastered, n.total), br = $('#btn-study-review');
    br.hidden = !n.review; br.innerHTML = icon('repeat') + 'Repasar ' + plural(n.review, 'pendiente', 'pendientes');
    function num(t, v, of) { return '<div><dt>' + t + '</dt><dd>' + v + (of ? ' <small>de ' + of + '</small>' : '') + '</dd></div>'; }
    var parts = [{ k: 'mastered', n: n.mastered, t: 'Dominadas' }, { k: 'review', n: n.review, t: 'Por repasar' }, { k: 'seen', n: n.seen, t: 'Vistas, sin evaluar' }];
    var html = '<dl class="nums">' + num('Tarjetas estudiadas', n.studied, n.total) + num('Conceptos dominados', n.mastered) + num('Pendientes de repaso', n.review) + num('Tarjetas favoritas', S.favs.length) + '</dl>';
    html += '<div class="stat-grid"><section class="box"><h2>Porcentaje de dominio</h2><div class="donut">' +
      ring(parts.map(function (x) { return { k: x.k, n: x.n, t: x.t + ': ' + x.n }; }), n.total, 10, '<text class="big" x="50" y="50" style="font-size:22px">' + p + ' %</text>', p + ' % de dominio') +
      '<ul class="legend">' + parts.concat([{ k: 'none', n: n.none, t: 'Sin estudiar' }]).map(function (x) { return '<li><i class="s-' + x.k + '"></i>' + x.t + '<b>' + x.n + '</b></li>'; }).join('') + '</ul></div></section>';
    html += '<section class="box"><h2>Progreso por categoría</h2><div class="cat-rows">' + CATS.map(function (c) {
      var k = count(byCat(c.id));
      return '<div class="cat-row"><p>' + c.name + '<span>' + k.mastered + ' de ' + k.total + ' dominadas</span></p><div class="bar" title="Dominadas: ' + k.mastered + '. Por repasar: ' + k.review + '. Sin evaluar: ' + k.seen + '. Sin estudiar: ' + k.none + '.">' +
        ['mastered', 'review', 'seen'].map(function (s) { return k[s] ? '<i class="s-' + s + '" data-w="' + k[s] / k.total * 100 + '"></i>' : ''; }).join('') + '</div></div>';
    }).join('') + '</div></section>';
    html += '</div><div class="stat-grid flip"><section class="box"><h2>Mapa de tarjetas</h2><div class="map">' + CATS.map(function (c) {
      return '<div class="map-row"><span>' + c.name + '</span>' + byCat(c.id).map(function (k) { var s = status(k.id); return '<button type="button" class="map-cell s-' + s + '" data-open="' + k.id + '" title="' + k.term + ': ' + STATE[s][0].toLowerCase() + '" aria-label="' + k.term + ': ' + STATE[s][0].toLowerCase() + '. Abrir tarjeta">' + (s === 'none' ? '' : icon(STATE[s][1])) + '</button>'; }).join('') + '</div>';
    }).join('') + '</div><p class="note">Cada casilla es una tarjeta. Selecciónala para abrirla.</p></section>';
    html += '<section class="box"><h2>Sesiones completadas</h2>' + (S.sessions.length ? '<ul class="sessions">' + S.sessions.slice(0, 6).map(function (s) {
      var d = new Date(s.t), txt = d.toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' }) + ', ' + d.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' }), li = document.createElement('li');
      li.innerHTML = '<span></span><time></time><b></b>';
      li.children[0].textContent = s.name; li.children[1].textContent = txt; li.children[2].textContent = s.mastered + ' de ' + s.total + (s.total === 1 ? ' dominada' : ' dominadas');
      return li.outerHTML;
    }).join('') + '</ul>' : '<p class="note" style="margin-top:0">Cuando evalúes todas las tarjetas de una sesión, aparecerá aquí con su resultado.</p>') + '</section></div>';
    $('#stats').innerHTML = html;
    grow($('#stats'));
  }

  function renderSettings() {
    var th = document.documentElement.dataset.theme;
    $$('[data-theme-set]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.themeSet === th); });
    $('#set-motion').setAttribute('aria-checked', motion());
    $('#storage-status').textContent = storageOK ? 'Tu progreso se guarda solo en este navegador. No se envía a ningún servidor.' : 'Este navegador no permite guardar datos. Tu progreso se perderá al cerrar la pestaña.';
    $('#btn-reset').disabled = !Object.keys(S.cards).length && !S.favs.length && !S.sessions.length && !S.session;
  }
  function setTheme(t) {
    S.prefs.theme = t; save(); applyPrefs(); renderChrome(); if (view === 'configuracion') renderSettings();
  }
  function applyPrefs() {
    var r = document.documentElement, reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    r.dataset.theme = S.prefs.theme === 'light' ? 'light' : 'dark';
    r.dataset.motion = S.prefs.motion === false || (S.prefs.motion === undefined && reduce) ? 'off' : 'on';
    $('meta[name="theme-color"]').content = r.dataset.theme === 'light' ? '#F3F6FB' : '#080E1A';
  }

  /* Eventos --------------------------------------------------------------- */
  function on(sel, ev, fn) { $(sel).addEventListener(ev, fn); }
  function released(e, fn) { /* tras un clic de puntero, el foco vuelve a la tarjeta para seguir con el teclado */
    fn(); if (e.detail > 0 && !S.session.done) $(flipped ? '#face-back h2' : '#face-front h2').focus({ preventScroll: true });
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-start],[data-deck],[data-open],[data-fav-open],[data-unfav],[data-act],[data-pick],[data-cell],[data-theme-set],[data-theme-toggle]'), d;
    if (!t) return;
    d = t.dataset;
    if (d.start) resumeOr(d.start);
    else if (d.deck) { if (d.deck !== S.session.deck || S.session.done) { start(d.deck); var c = $('#deck-chips [aria-pressed="true"]'); if (c) c.focus({ preventScroll: true }); } }
    else if (d.open) openCard(d.open);
    else if (d.favOpen) openCard(d.favOpen, 'favs');
    else if (d.unfav) { toggleFav(d.unfav); renderFavs(); $('#view-favoritos h1').focus({ preventScroll: true }); }
    else if (d.act) resultAction(d.act);
    else if (d.pick) pick(lab.sel === d.pick ? '' : d.pick);
    else if (d.cell) { if (d.cell !== lab.type) { lab.type = d.cell; renderLab(); } }
    else if (d.themeSet) setTheme(d.themeSet);
    else if (own(d, 'themeToggle')) setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });
  on('#btn-start', 'click', function () { if (S.session && !S.session.done) go('flashcards'); else start('all'); });
  on('#btn-shuffle', 'click', function (e) { released(e, toggleShuffle); });
  on('#btn-fav', 'click', function (e) { released(e, function () { toggleFav(S.session.ids[S.session.idx]); drawMeta(); }); });
  on('#btn-prev', 'click', function (e) { released(e, function () { move(-1); }); });
  on('#btn-next', 'click', function (e) { released(e, function () { move(1); }); });
  on('#btn-review', 'click', function (e) { released(e, function () { rate('review'); }); });
  on('#btn-master', 'click', function (e) { released(e, function () { rate('mastered'); }); });
  on('#btn-study-favs', 'click', function () { start('favs'); });
  on('#btn-study-review', 'click', function () { start('review'); });
  on('#skip', 'click', function () { $('#main').focus(); });
  on('#lab-svg', 'click', function (e) { var g = e.target.closest('[data-org]'); pick(g && g.dataset.org !== lab.sel ? g.dataset.org : ''); });
  on('#lab-svg', 'pointermove', function (e) { if (e.pointerType !== 'mouse') return; var g = e.target.closest('[data-org]'); stageName(g ? g.dataset.org : ''); });
  on('#lab-svg', 'pointerleave', function () { stageName(); });
  on('#set-motion', 'click', function () { S.prefs.motion = !motion(); save(); applyPrefs(); renderSettings(); });
  on('#btn-reset', 'click', function () {
    var n = count(CARDS);
    $('#reset-text').textContent = 'Se borrarán ' + plural(n.studied, 'tarjeta estudiada', 'tarjetas estudiadas') + ', ' + plural(S.favs.length, 'favorita', 'favoritas') + ' y ' + plural(S.sessions.length, 'sesión', 'sesiones') + '. Esta acción no se puede deshacer.';
    $('#reset-dialog').showModal(); $('#reset-cancel').focus();
  });
  on('#reset-cancel', 'click', function () { $('#reset-dialog').close(); });
  on('#reset-dialog', 'click', function (e) { if (e.target === this) this.close(); });
  on('#reset-confirm', 'click', function () {
    S.cards = {}; S.favs = []; S.sessions = []; S.session = null; save();
    $('#reset-dialog').close(); refresh(); $('#view-configuracion h1').focus({ preventScroll: true }); toast('Progreso reiniciado');
  });
  document.addEventListener('keydown', onKey);
  window.addEventListener('hashchange', route);
  window.addEventListener('storage', function (e) { if (e.key === KEY) { S = load(); applyPrefs(); refresh(); } });

  initSwipe();
  applyPrefs();
  route(true);
})();
