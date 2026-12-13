/**
 * Catálogo fijo de las 100 citas románticas de "Bitácora de Amor".
 * Cada cita cuenta con un número único (1-100), descripción, categoría,
 * cantidad de espacios fotográficos requeridos (1 a 4) y guías detalladas
 * de pose, encuadre y composición para cada espacio.
 */

const DATES_100 = [
  {
    number: 1,
    title: 'Picnic al atardecer en el parque',
    description: 'Preparen una manta, fruta fresca y su bebida favorita para ver caer el sol juntos sobre el césped.',
    category: 'Naturaleza',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Brindis en la manta',
        poseGuide: 'Sentados lado a lado sobre la manta, chocando suavemente sus vasos mientras se miran sonriendo.',
        framingGuide: 'Plano medio abierto en ángulo ligeramente picado mostrando parte de la manta y la cesta.',
        compositionTip: 'Ubíquense en el tercio izquierdo dejando espacio dorado del cielo al fondo para luz cálida.'
      },
      {
        slotIndex: 2,
        title: 'Silueta con luz dorada',
        poseGuide: 'De pie abrazados o frente a frente tocando sus frentes con el sol justo detrás.',
        framingGuide: 'Plano americano horizontal capturando de rodillas hacia arriba y el horizonte abierto.',
        compositionTip: 'Expongan hacia el cielo brillante para lograr un contraluz romántico y siluetas definidas.'
      }
    ]
  },
  {
    number: 2,
    title: 'Noche de pizza casera desde cero',
    description: 'Amasen la base juntos, elijan ingredientes inesperados y horneen su propia pizza artesanal en casa.',
    category: 'Gastronomía',
    requiredPhotos: 3,
    slots: [
      {
        slotIndex: 1,
        title: 'Manos enharinadas',
        poseGuide: 'Estirando la masa juntos con un poco de harina en las mejillas o en las manos.',
        framingGuide: 'Plano medio en la cocina con la encimera visible en primer plano.',
        compositionTip: 'Usen luz lateral de ventana o campana para resaltar el polvo de harina en el aire.'
      },
      {
        slotIndex: 2,
        title: 'Detalle de la pizza lista',
        poseGuide: 'Sosteniendo ambos un borde de la tabla de madera con la pizza recién salida del horno.',
        framingGuide: 'Plano cenital (desde arriba) a 90 grados sobre la mesa.',
        compositionTip: 'Centren la pizza circular y añadan hojas de albahaca o servilletas de tela en las esquinas.'
      },
      {
        slotIndex: 3,
        title: 'Primer mordisco compartido',
        poseGuide: 'Cada uno tomando una porción y mirándose divertidos con el queso estirado.',
        framingGuide: 'Primer plano cerrado a la altura de sus rostros.',
        compositionTip: 'Mantengan el fondo ligeramente desenfocado para centrar toda la atención en sus expresiones.'
      }
    ]
  },
  {
    number: 3,
    title: 'Caminata bajo las estrellas',
    description: 'Aléjense de las luces de la ciudad con un termo de chocolate caliente para observar constelaciones.',
    category: 'Nocturna',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Caminando tomados de la mano',
        poseGuide: 'Caminando hacia adelante mientras uno mira hacia atrás sonriendo o mirando hacia el cielo.',
        framingGuide: 'Plano entero con el camino y el cielo nocturno ocupando dos tercios superiores.',
        compositionTip: 'Apoyen el teléfono en un trípode o superficie firme con modo noche de 3 segundos.'
      },
      {
        slotIndex: 2,
        title: 'Reflejo con luz cálida',
        poseGuide: 'Abrazados compartiendo una manta o bufanda iluminados por una linterna cálida o farol.',
        framingGuide: 'Plano medio corto a la altura del pecho.',
        compositionTip: 'Coloquen la fuente de luz suave por debajo o de lado para crear atmósfera íntima.'
      }
    ]
  },
  {
    number: 4,
    title: 'Desayuno sorpresa en la cama',
    description: 'Preparen café recién hecho, panqueques o tostadas especiales y disfruten una mañana sin prisas.',
    category: 'En casa',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'La bandeja matutina',
        poseGuide: 'Uno sosteniendo la bandeja sobre las sábanas y el otro estirando la mano hacia la taza.',
        framingGuide: 'Plano detalle cenital inclinado a 45 grados.',
        compositionTip: 'Aprovechen la luz natural suave de la mañana entrando por la ventana lateral.'
      },
      {
        slotIndex: 2,
        title: 'Selfie despeinados',
        poseGuide: 'Recostados hombro con hombro entre almohadas con sus tazas en mano.',
        framingGuide: 'Primer plano horizontal estilo selfie íntimo.',
        compositionTip: 'Tonos claros en las sábanas ayudan a dar sensación de calma y calidez hogareña.'
      }
    ]
  },
  {
    number: 5,
    title: 'Tarde de librería y café',
    description: 'Elijan un libro sorpresa el uno para el otro con una dedicatoria escrita en la primera página.',
    category: 'Cultural',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Intercambio entre estanterías',
        poseGuide: 'De pie en un pasillo de libros, sosteniendo cada uno el libro elegido frente al pecho.',
        framingGuide: 'Plano medio con líneas de perspectiva de los estantes hacia el fondo.',
        compositionTip: 'Usen la simetría del pasillo para enmarcarlos en el centro de la toma.'
      },
      {
        slotIndex: 2,
        title: 'Dedicatoria y café',
        poseGuide: 'Manos sosteniendo el libro abierto junto a dos tazas de café sobre una mesa de madera.',
        framingGuide: 'Plano detalle desde arriba.',
        compositionTip: 'Crean una diagonal visual entre la taza, las manos y el texto de la dedicatoria.'
      }
    ]
  },
  {
    number: 6,
    title: 'Pintura en pareja sin ver el lienzo del otro',
    description: 'Compren dos lienzos pequeños y pinten el retrato del otro o un paisaje para revelarlo al final.',
    category: 'Creativa',
    requiredPhotos: 3,
    slots: [
      {
        slotIndex: 1,
        title: 'En plena concentración',
        poseGuide: 'Sentados frente a frente con los pinceles en mano y gestos de concentración o risa.',
        framingGuide: 'Plano medio lateral mostrando ambos caballetes de espaldas o en escorzo.',
        compositionTip: 'Coloquen las paletas de colores en primer plano para dar profundidad.'
      },
      {
        slotIndex: 2,
        title: 'La gran revelación',
        poseGuide: 'Girando ambos cuadros hacia la cámara al mismo tiempo con expresiones de sorpresa.',
        framingGuide: 'Plano medio frontal con los dos lienzos claramente visibles.',
        compositionTip: 'Aseguren buena iluminación frontal uniforme para que los colores de la pintura destaquen.'
      },
      {
        slotIndex: 3,
        title: 'Firmando la obra',
        poseGuide: 'Mostrando los cuadros terminados apoyados uno junto al otro.',
        framingGuide: 'Primer plano centrado en los dos lienzos y sus manos.',
        compositionTip: 'Limpien el entorno de objetos distractores para que la textura de la pintura brille.'
      }
    ]
  },
  {
    number: 7,
    title: 'Ruta en bicicleta por la ciudad o sendero',
    description: 'Recorran una ruta verde o ciclovía nueva haciendo paradas para hidratarse y admirar el paisaje.',
    category: 'Aventura',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Junto a las bicicletas',
        poseGuide: 'Apoyados en sus bicicletas mirando hacia el paisaje o chocando los cascos.',
        framingGuide: 'Plano entero horizontal con ambos vehículos completos en el cuadro.',
        compositionTip: 'Dejen espacio hacia la dirección a la que miran para transmitir movimiento.'
      },
      {
        slotIndex: 2,
        title: 'Descanso en el mirador',
        poseGuide: 'Sentados en una banca o pasto con las bicicletas desenfocadas atrás.',
        framingGuide: 'Plano medio relajado.',
        compositionTip: 'Busquen sombra abierta para evitar sombras duras del mediodía en los rostros.'
      }
    ]
  },
  {
    number: 8,
    title: 'Maratón de películas de su infancia',
    description: 'Armen un fuerte de almohadas y luces cálidas para volver a ver las películas con las que crecieron.',
    category: 'En casa',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'El fuerte terminado',
        poseGuide: 'Asomando sus cabezas desde adentro del fuerte iluminado por guirnaldas de luces.',
        framingGuide: 'Plano medio frontal a ras del suelo.',
        compositionTip: 'Apaguen la luz principal del cuarto para que las luces LED creen un bokeh cálido.'
      },
      {
        slotIndex: 2,
        title: 'Palomitas y nostalgia',
        poseGuide: 'Compartiendo un gran tazón de palomitas tapados hasta los hombros con mantas.',
        framingGuide: 'Primer plano iluminado por el brillo de la pantalla.',
        compositionTip: 'Activen temporizador o control remoto para capturar una risa genuina.'
      }
    ]
  },
  {
    number: 9,
    title: 'Amanecer frente al mar o mirador',
    description: 'Madruguen con abrigo y café caliente para ser los primeros en recibir el primer rayo de sol.',
    category: 'Naturaleza',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Hora azul antes del sol',
        poseGuide: 'Abrazados de espaldas mirando el horizonte pastel antes de que salga el sol.',
        framingGuide: 'Plano entero amplio con mucho cielo reflejando tonos rosados y azules.',
        compositionTip: 'Coloquen la línea del horizonte en el tercio inferior para dar protagonismo al cielo.'
      },
      {
        slotIndex: 2,
        title: 'Primeros rayos de luz',
        poseGuide: 'De perfil mirándose y sonriendo mientras el sol ilumina sus rostros lateralmente.',
        framingGuide: 'Plano medio cerrado.',
        compositionTip: 'La luz rasante del amanecer resalta textura y brillo natural en los ojos.'
      }
    ]
  },
  {
    number: 10,
    title: 'Clase o noche de baile en la sala',
    description: 'Pongan tutoriales de salsa, bachata o tango, muevan la mesa y bailen descalzos en casa.',
    category: 'Creativa',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'El giro perfecto',
        poseGuide: 'Uno haciendo girar al otro de la mano con movimiento en la ropa.',
        framingGuide: 'Plano entero vertical dejando margen superior e inferior.',
        compositionTip: 'Disparen en ráfaga para congelar justo el instante de mayor alegría y movimiento.'
      },
      {
        slotIndex: 2,
        title: 'Pose final de tango',
        poseGuide: 'Inclinación dramática clásica sosteniéndose firmemente con miradas intensas o divertidas.',
        framingGuide: 'Plano americano diagonal.',
        compositionTip: 'Inclinen ligeramente el encuadre para reforzar el dinamismo de la pose.'
      }
    ]
  },
  {
    number: 11,
    title: 'Cata casera de chocolates o quesos',
    description: 'Compren 5 variedades distintas, tápenle los ojos al otro y jueguen a adivinar sabores y notas.',
    category: 'Gastronomía',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Prueba a ciegas',
        poseGuide: 'Uno con antifaz probando un bocado que el otro le acerca suavemente.',
        framingGuide: 'Plano medio cercano enfocado en la expresión de curiosidad.',
        compositionTip: 'Capten el momento justo antes o después de probar para una reacción auténtica.'
      },
      {
        slotIndex: 2,
        title: 'Tabla de degustación',
        poseGuide: 'Sus manos señalando sus favoritos sobre la tabla artesanal.',
        framingGuide: 'Plano cenital con etiquetas o notas escritas a mano.',
        compositionTip: 'Ordenen los elementos de menor a mayor tamaño para un look editorial.'
      }
    ]
  },
  {
    number: 12,
    title: 'Visita a un jardín botánico o invernadero',
    description: 'Piérdanse entre plantas exóticas, orquídeas y senderos húmedos respirando aire puro.',
    category: 'Naturaleza',
    requiredPhotos: 3,
    slots: [
      {
        slotIndex: 1,
        title: 'Entre hojas gigantes',
        poseGuide: 'Asomándose juntos entre grandes hojas tropicales mirando hacia la cámara.',
        framingGuide: 'Plano medio enmarcado naturalmente por vegetación en primer plano.',
        compositionTip: 'Usen las hojas cercanas desenfocadas como marco natural alrededor de ustedes.'
      },
      {
        slotIndex: 2,
        title: 'Paseo bajo cristal',
        poseGuide: 'Caminando de la mano bajo la estructura de vidrio o arco de flores.',
        framingGuide: 'Plano entero vertical destacando la altura del invernadero.',
        compositionTip: 'La luz difusa de los invernaderos funciona como un softbox natural ideal para retratos.'
      },
      {
        slotIndex: 3,
        title: 'Detalle floral y manos',
        poseGuide: 'Sus manos entrelazadas cerca de una flor llamativa o cactus.',
        framingGuide: 'Primer plano detalle con poca profundidad de campo.',
        compositionTip: 'Busquen contraste entre el tono de piel y el verde intenso del fondo.'
      }
    ]
  },
  {
    number: 13,
    title: 'Escribir cartas para abrir en 5 años',
    description: 'Escríbanse en papel sus sueños, promesas y recuerdos actuales, séllenlas y guárdenlas juntos.',
    category: 'Romántica',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Escribiendo en silencio',
        poseGuide: 'Sentados espalda con espalda o en extremos opuestos de la mesa concentrados en su carta.',
        framingGuide: 'Plano medio amplio mostrando ambos en el mismo encuadre.',
        compositionTip: 'Una lámpara de escritorio cálida aporta tono cinematográfico y nostálgico.'
      },
      {
        slotIndex: 2,
        title: 'Sobres sellados',
        poseGuide: 'Sosteniendo ambos sobres con la fecha futura escrita en grande frente a sus pechos.',
        framingGuide: 'Plano medio corto enfocando nitidamente la fecha en los sobres.',
        compositionTip: 'Pueden dejar sus rostros suavemente desenfocados detrás de los sobres.'
      }
    ]
  },
  {
    number: 14,
    title: 'Tour gastronómico de comida callejera',
    description: 'Recorran un mercado nocturno o feria probando al menos cuatro antojitos diferentes para compartir.',
    category: 'Gastronomía',
    requiredPhotos: 3,
    slots: [
      {
        slotIndex: 1,
        title: 'Luces del mercado',
        poseGuide: 'Sonriendo frente a los letreros luminosos o puestos de comida.',
        framingGuide: 'Plano medio nocturno con luces de fondo.',
        compositionTip: 'Párense cerca de un puesto iluminado para que sus rostros reciban buena luz.'
      },
      {
        slotIndex: 2,
        title: 'El platillo estrella',
        poseGuide: 'Cada uno sosteniendo un platillo distinto acercándolos al lente.',
        framingGuide: 'Primer plano de la comida con ambos sonriendo detrás.',
        compositionTip: 'Enfoquen la comida en primer plano si desean destacar los colores y texturas.'
      },
      {
        slotIndex: 3,
        title: 'Postre compartido',
        poseGuide: 'Compartiendo un helado, churros o crepa caminando por la calle.',
        framingGuide: 'Selfie angular dinámico.',
        compositionTip: 'Sostengan el teléfono ligeramente por encima de la línea de los ojos.'
      }
    ]
  },
  {
    number: 15,
    title: 'Spa casero con mascarillas y velas',
    description: 'Desconéctense del móvil, pongan música relajante, velas aromáticas y consiéntanse con masajes.',
    category: 'Bienestar',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Momento mascarilla',
        poseGuide: 'Con batas o toallas y mascarillas faciales haciendo caras graciosas frente al espejo.',
        framingGuide: 'Plano medio reflejado en el espejo del baño o habitación.',
        compositionTip: 'Aseguren que el lente esté limpio y eviten usar flash directo en el espejo.'
      },
      {
        slotIndex: 2,
        title: 'Té y velas',
        poseGuide: 'Relajados en el sofá con tazas de infusión y velas encendidas en la mesita.',
        framingGuide: 'Plano general acogedor de la sala.',
        compositionTip: 'El contraste entre luz fría de ventana y luz cálida de velas queda muy armónico.'
      }
    ]
  },
  {
    number: 16,
    title: 'Noche de juegos de mesa y apuestas dulces',
    description: 'Saquen cartas, dominó o su juego de mesa favorito; quien pierda prepara el postre del fin de semana.',
    category: 'En casa',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Estrategia en juego',
        poseGuide: 'Uno mirando sus cartas con cara de póker y el otro observando sospechoso.',
        framingGuide: 'Plano medio sobre la mesa de juego.',
        compositionTip: 'Coloquen fichas, dados o cartas en primer plano para contextualizar la escena.'
      },
      {
        slotIndex: 2,
        title: 'Celebración del ganador',
        poseGuide: 'El ganador celebrando con los brazos arriba y el otro aplaudiendo o haciendo puchero.',
        framingGuide: 'Plano medio frontal.',
        compositionTip: 'Exageren un poco la actuación para que la foto cuente una historia divertida.'
      }
    ]
  },
  {
    number: 17,
    title: 'Paseo en bote, kayak o lancha',
    description: 'Remen juntos en un lago o parque acuático sintiendo la brisa y probando su trabajo en equipo.',
    category: 'Aventura',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Remando en sincronía',
        poseGuide: 'Sentados en fila en el kayak mirando hacia atrás a la cámara con los remos arriba.',
        framingGuide: 'Selfie gran angular desde la proa.',
        compositionTip: 'Usen funda impermeable con correa y mantengan el horizonte recto sobre el agua.'
      },
      {
        slotIndex: 2,
        title: 'Reflejo en el lago',
        poseGuide: 'Detenidos en aguas tranquilas chocando los remos o abrazándose con cuidado.',
        framingGuide: 'Plano abierto mostrando agua, cielo y montañas o árboles.',
        compositionTip: 'Busquen simetría con el reflejo del bote sobre la superficie del agua.'
      }
    ]
  },
  {
    number: 18,
    title: 'Recrear su primera foto juntos',
    description: 'Vuelvan al lugar donde empezó todo o vístanse similar para recrear exactamente su primera fotografía.',
    category: 'Romántica',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'La recreación exacta',
        poseGuide: 'Imiten exactamente la misma postura, ángulos de cabeza y distancia de aquella primera foto.',
        framingGuide: 'Idéntico encuadre y proporción que la fotografía original.',
        compositionTip: 'Consulten la foto vieja antes de disparar para alinear fondo y perspectiva.'
      },
      {
        slotIndex: 2,
        title: 'Foto de la foto',
        poseGuide: 'Sosteniendo la foto original impresa o en otro celular frente al mismo escenario actual.',
        framingGuide: 'Primer plano con el lugar actual desenfocado detrás.',
        compositionTip: 'El contraste pasado-presente crea un recuerdo sumamente emotivo en la bitácora.'
      }
    ]
  },
  {
    number: 19,
    title: 'Visita a un museo o galería de arte',
    description: 'Recorran exposiciones comentando qué obra se llevarían a casa y cuál les genera más preguntas.',
    category: 'Cultural',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Contemplando una obra',
        poseGuide: 'De espaldas o de tres cuartos mirando juntos un cuadro o escultura llamativa.',
        framingGuide: 'Plano entero minimalista dejando aire alrededor de la obra y ustedes.',
        compositionTip: 'Aprovechen las líneas limpias y paredes neutras de los museos para composición minimalista.'
      },
      {
        slotIndex: 2,
        title: 'Retrato arquitectónico',
        poseGuide: 'Subiendo una escalera moderna o caminando por un pasillo con arcos o ventanales.',
        framingGuide: 'Plano general geométrico.',
        compositionTip: 'Usen sombras proyectadas por ventanales para añadir dramatismo artístico.'
      }
    ]
  },
  {
    number: 20,
    title: 'Armar un rompecabezas de 1000 piezas',
    description: 'Elijan una ilustración bonita, sirvan vino o té y avancen juntos pieza por pieza durante la tarde.',
    category: 'En casa',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Buscando los bordes',
        poseGuide: 'Inclinados sobre la mesa señalando piezas juntos.',
        framingGuide: 'Plano medio inclinado mostrando el avance del rompecabezas.',
        compositionTip: 'Una toma desde un ángulo elevado muestra mejor el tapete y todas las piezas.'
      },
      {
        slotIndex: 2,
        title: 'La última pieza',
        poseGuide: 'Sosteniendo ambos la última pieza justo antes de encajarla en el centro.',
        framingGuide: 'Primer plano de sus manos y el rompecabezas casi completo.',
        compositionTip: 'Enfoquen la pieza faltante para destacar la satisfacción del logro compartido.'
      }
    ]
  },
  {
    number: 21,
    title: 'Cazar ofertas en un mercado de pulgas',
    description: 'Con un presupuesto pequeño, busquen un objeto vintage o vinilo que cuente una historia para su hogar.',
    category: 'Cultural',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Explorando antigüedades',
        poseGuide: 'Examinando juntos una cámara vieja, espejo o disco de vinilo.',
        framingGuide: 'Plano medio espontáneo entre mesas de antigüedades.',
        compositionTip: 'Los tonos cálidos y texturas de madera de estos mercados quedan geniales en formato Polaroid.'
      },
      {
        slotIndex: 2,
        title: 'El tesoro encontrado',
        poseGuide: 'Mostrando orgullosos el objeto elegido hacia la cámara.',
        framingGuide: 'Plano medio corto con el tesoro enfocado en primer plano.',
        compositionTip: 'Aseguren fondo sencillo para que los detalles del objeto vintage resalten.'
      }
    ]
  },
  {
    number: 22,
    title: 'Noche de karaoke privado',
    description: 'Conviertan la sala en escenario, usen cucharas de micrófono y canten a todo pulmón sus himnos de pareja.',
    category: 'En casa',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Dúo apasionado',
        poseGuide: 'Cantando frente a frente con los ojos cerrados sosteniendo micrófonos improvisados.',
        framingGuide: 'Plano medio iluminado por luces de colores o pantalla de TV.',
        compositionTip: 'Disparen en el clímax de la canción para capturar energía real.'
      },
      {
        slotIndex: 2,
        title: 'Saludo al público',
        poseGuide: 'Haciendo una reverencia exagerada o abrazo triunfal al terminar el concierto.',
        framingGuide: 'Plano entero divertido.',
        compositionTip: 'Incluyan el televisor con la letra detrás como guiño visual del karaoke.'
      }
    ]
  },
  {
    number: 23,
    title: 'Senderismo hacia una cascada o cumbre',
    description: 'Preparen mochilas ligeras, botas cómodas y conquisten juntos un sendero rodeado de bosque.',
    category: 'Aventura',
    requiredPhotos: 3,
    slots: [
      {
        slotIndex: 1,
        title: 'Inicio de la ruta',
        poseGuide: 'Con mochilas puestas mirando hacia el sendero arbolado listos para empezar.',
        framingGuide: 'Plano entero de espaldas con el camino guiando la mirada al fondo.',
        compositionTip: 'Usen las líneas del sendero como líneas guía hacia ustedes.'
      },
      {
        slotIndex: 2,
        title: 'Cruzando el puente o bosque',
        poseGuide: 'Uno adelante tendiendo la mano hacia atrás al otro.',
        framingGuide: 'Plano medio en perspectiva de primera persona.',
        compositionTip: 'Esta pose clásica transmite complicidad y aventura compartida.'
      },
      {
        slotIndex: 3,
        title: 'Meta alcanzada',
        poseGuide: 'Sentados sobre una roca frente a la cascada o vista panorámica.',
        framingGuide: 'Plano gran angular mostrando la inmensidad del paisaje.',
        compositionTip: 'Ubíquense en una esquina inferior para enfatizar la escala de la naturaleza.'
      }
    ]
  },
  {
    number: 24,
    title: 'Hornear galletas o pastel decorado',
    description: 'Escojan una receta dulce, preparen glaseado de colores y decoren cada galleta con mensajes internos.',
    category: 'Gastronomía',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Decoración minuciosa',
        poseGuide: 'Concentrados usando manga pastelera sobre la bandeja recién horneada.',
        framingGuide: 'Plano medio inclinado mostrando la mesa llena de chispas y glaseado.',
        compositionTip: 'Colores vivos en los ingredientes crean una paleta alegre sin necesidad de filtros.'
      },
      {
        slotIndex: 2,
        title: 'Galletas con mensaje',
        poseGuide: 'Sosteniendo sus dos galletas mejor decoradas frente a sus sonrisas.',
        framingGuide: 'Primer plano enfocado en las galletas y sus rostros ligeramente detrás.',
        compositionTip: 'Usen apertura amplia o modo retrato para destacar el glaseado.'
      }
    ]
  },
  {
    number: 25,
    title: 'Tarde de patinaje sobre ruedas o hielo',
    description: 'Deslícense juntos tomados de la mano, rían de las caídas y recuperen el equilibrio abrazados.',
    category: 'Aventura',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Patines atados',
        poseGuide: 'Sentados en la banca mostrando los pies juntos con los patines ya colocados.',
        framingGuide: 'Plano detalle desde arriba hacia los pies.',
        compositionTip: 'Simetría perfecta colocando ambos pares de patines paralelos.'
      },
      {
        slotIndex: 2,
        title: 'En movimiento en la pista',
        poseGuide: 'Deslizándose tomados de las dos manos mirándose entre risas.',
        framingGuide: 'Plano entero en pista con luz ambiental.',
        compositionTip: 'Sigan el movimiento ligeramente con la cámara para lograr un sutil barrido dinámico.'
      }
    ]
  },
  {
    number: 26,
    title: 'Lectura compartida en voz alta',
    description: 'Escojan cuentos cortos o poesía y túrnense para leerse en voz alta bajo una manta con lluvia o música suave.',
    category: 'Romántica',
    requiredPhotos: 1,
    slots: [
      {
        slotIndex: 1,
        title: 'Rincón de lectura',
        poseGuide: 'Uno apoyando la cabeza en el hombro o regazo del otro mientras leen un mismo libro.',
        framingGuide: 'Plano medio cálido en sillón o ventana.',
        compositionTip: 'Encuadren con luz lateral de lámpara o tarde nublada para un aura serena.'
      }
    ]
  },
  {
    number: 27,
    title: 'Día sin teléfonos (Detox digital)',
    description: 'Guarden los móviles en un cajón durante 12 horas y dedíquense solo a conversar, caminar y jugar; tomen la foto solo al final.',
    category: 'Bienestar',
    requiredPhotos: 1,
    slots: [
      {
        slotIndex: 1,
        title: 'Recuerdo tras el detox',
        poseGuide: 'Abrazados relajados al final del día sosteniendo un reloj o nota con las horas desconectados.',
        framingGuide: 'Plano medio natural sin poses forzadas.',
        compositionTip: 'La tranquilidad en sus rostros después de un día sin pantallas será el centro de la foto.'
      }
    ]
  },
  {
    number: 28,
    title: 'Cine en autocinema o proyector al aire libre',
    description: 'Improvisen una sábana blanca en el patio o vayan a un autocinema con mantas y hamburguesas.',
    category: 'Nocturna',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Cajuela o patio preparado',
        poseGuide: 'Acomodados entre cojines y luces de hadas con la pantalla al fondo.',
        framingGuide: 'Plano general desde atrás mostrando la pantalla iluminada.',
        compositionTip: 'El brillo del proyector crea un marco espectacular si evitan el flash.'
      },
      {
        slotIndex: 2,
        title: 'Brindis de función',
        poseGuide: 'Chocando sus bebidas con la película proyectada detrás.',
        framingGuide: 'Primer plano con bokeh nocturno.',
        compositionTip: 'Usen la luz cálida de una guirnalda cerca de sus rostros para iluminarlos.'
      }
    ]
  },
  {
    number: 29,
    title: 'Intercambio de outfits por un día',
    description: 'Elijan la ropa que usará el otro para salir a almorzar y diviértanse viendo su propio estilo en su pareja.',
    category: 'Creativa',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Look completo elegido',
        poseGuide: 'Posando como modelos de revista mostrando el outfit completo que eligió el otro.',
        framingGuide: 'Plano entero frente a una pared lisa o calle bonita.',
        compositionTip: 'Bajen ligeramente el ángulo de la cámara para estilizar la figura.'
      },
      {
        slotIndex: 2,
        title: 'Reacción divertida',
        poseGuide: 'Riéndose mientras señalan la prenda más inesperada del atuendo.',
        framingGuide: 'Plano medio espontáneo.',
        compositionTip: 'Capturen gestos naturales sin posar demasiado.'
      }
    ]
  },
  {
    number: 30,
    title: 'Plantar juntos una maceta o árbol',
    description: 'Elijan una planta resistente para su hogar, pónganle nombre y véanla crecer junto con su relación.',
    category: 'Creativa',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Manos en la tierra',
        poseGuide: 'Cuatro manos presionando suavemente la tierra alrededor de la nueva planta.',
        framingGuide: 'Primer plano cerrado a la maceta y sus manos.',
        compositionTip: 'Luz natural de balcón o jardín resalta el contraste verde de las hojas.'
      },
      {
        slotIndex: 2,
        title: 'Retrato con el nuevo integrante',
        poseGuide: 'Sosteniendo juntos la maceta terminada entre los dos.',
        framingGuide: 'Plano medio centrado.',
        compositionTip: 'Coloquen la maceta en el centro inferior y sus rostros juntándose detrás.'
      }
    ]
  },
  {
    number: 31,
    title: 'Desayuno en una cafetería que nunca hayan visitado',
    description: 'Elijan un barrio nuevo, entren a la cafetería que mejor huela y pidan algo fuera de su zona de confort.',
    category: 'Gastronomía',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Mesa junto a la ventana',
        poseGuide: 'Uno sirviendo o sosteniendo la taza mientras conversan animadamente.',
        framingGuide: 'Plano medio lateral a través o junto al ventanal.',
        compositionTip: 'La luz de cafetería junto a ventana ofrece sombras suaves muy favorecedoras.'
      },
      {
        slotIndex: 2,
        title: 'Arte latte y pastelería',
        poseGuide: 'Sus manos acercando los platos y tazas al centro de la mesa.',
        framingGuide: 'Plano cenital con estética editorial.',
        compositionTip: 'Dejen espacio limpio en una esquina para equilibrar el encuadre.'
      }
    ]
  },
  {
    number: 32,
    title: 'Subir a un mirador o azotea de noche',
    description: 'Contemplen las luces de toda la ciudad desde las alturas mientras escuchan su playlist compartida.',
    category: 'Nocturna',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Luces de la ciudad',
        poseGuide: 'Abrazados junto a la barandilla mirando el horizonte iluminado.',
        framingGuide: 'Plano medio de tres cuartos con la ciudad desenfocada.',
        compositionTip: 'Las luces lejanas forman círculos bokeh dorados si enfocan de cerca a la pareja.'
      },
      {
        slotIndex: 2,
        title: 'Beso bajo la noche',
        poseGuide: 'Beso en la mejilla o frente mientras ambos sostienen el barandal.',
        framingGuide: 'Plano medio cerrado horizontal.',
        compositionTip: 'Mantengan firme el pulso o usen apoyo para evitar trepidación nocturna.'
      }
    ]
  },
  {
    number: 33,
    title: 'Taller casero de origami o arcilla polimérica',
    description: 'Moldeen portavasos, imanes o figuras de papel para regalarse mutuamente al terminar.',
    category: 'Creativa',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Manos creando',
        poseGuide: 'Moldeando la arcilla o doblando papel uno junto al otro en la mesa.',
        framingGuide: 'Plano medio detalle sobre el área de trabajo.',
        compositionTip: 'Ordenen herramientas alrededor en semicírculo para enmarcar sus manos.'
      },
      {
        slotIndex: 2,
        title: 'Creaciones terminadas',
        poseGuide: 'Sosteniendo en las palmas abiertas las figuras ya secas o dobladas.',
        framingGuide: 'Primer plano de las manos juntas con sus rostros sonrientes al fondo.',
        compositionTip: 'Fondo neutro ayuda a distinguir los pequeños detalles de las piezas.'
      }
    ]
  },
  {
    number: 34,
    title: 'Noche de cocina de otro país',
    description: 'Elijan un país al azar en el mapa y cocinen su plato típico escuchando música tradicional de ese lugar.',
    category: 'Gastronomía',
    requiredPhotos: 3,
    slots: [
      {
        slotIndex: 1,
        title: 'Preparando ingredientes',
        poseGuide: 'Cortando vegetales o sazonando juntos con copas o bebidas temáticas.',
        framingGuide: 'Plano medio dinámico en la cocina.',
        compositionTip: 'Incluyan especias y colores variados sobre la tabla para dar vida a la imagen.'
      },
      {
        slotIndex: 2,
        title: 'Presentación del plato',
        poseGuide: 'Sosteniendo cada uno su plato terminado con orgullo de chef.',
        framingGuide: 'Plano medio frontal.',
        compositionTip: 'Sirvan en platos bonitos y limpien bordes antes de fotografiar.'
      },
      {
        slotIndex: 3,
        title: 'Brindis temático',
        poseGuide: 'Sentados a la mesa con velas brindando por el viaje culinario.',
        framingGuide: 'Plano medio sentado.',
        compositionTip: 'Encuadren ligeramente desde un extremo de la mesa para dar profundidad.'
      }
    ]
  },
  {
    number: 35,
    title: 'Tour en tranvía, teleférico o tren panorámico',
    description: 'Suban a un transporte panorámico sin prisa solo para mirar el paisaje cambiar por la ventana.',
    category: 'Aventura',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Mirando por la ventana',
        poseGuide: 'Sentados juntos apoyando las cabezas mientras observan por el cristal.',
        framingGuide: 'Plano medio desde el asiento contiguo.',
        compositionTip: 'Usen el marco de la ventana como encuadre dentro del encuadre.'
      },
      {
        slotIndex: 2,
        title: 'Selfie en las alturas',
        poseGuide: 'Sonriendo hacia la cámara con el paisaje exterior claramente visible detrás.',
        framingGuide: 'Primer plano horizontal.',
        compositionTip: 'Peguen el lente cerca del vidrio para reducir reflejos internos.'
      }
    ]
  },
  {
    number: 36,
    title: 'Crear la cápsula del tiempo de su año',
    description: 'Reúnan boletos de cine, recibos especiales, una nota escrita y guárdenlos en una caja decorada.',
    category: 'Romántica',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Tesoros sobre la mesa',
        poseGuide: 'Extendiendo todos los recuerdos y boletos alrededor de la caja abierta.',
        framingGuide: 'Plano cenital organizado estilo flat-lay.',
        compositionTip: 'Distribuyan los papeles por tamaño y color dejando espacio entre ellos.'
      },
      {
        slotIndex: 2,
        title: 'Cerrando la cápsula',
        poseGuide: 'Ambos colocando sus manos encima de la caja ya cerrada.',
        framingGuide: 'Plano medio cercano.',
        compositionTip: 'Pueden atar un listón alrededor para un acabado simbólico elegante.'
      }
    ]
  },
  {
    number: 37,
    title: 'Tarde de boliche, billar o arcade',
    description: 'Compitan sanamente entre risas, choquen las manos tras cada punto y celebren en los juegos clásicos.',
    category: 'Aventura',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Luces neón de la pista',
        poseGuide: 'Sosteniendo las bolas de boliche o tacos de billar espalda con espalda.',
        framingGuide: 'Plano americano con estética retro.',
        compositionTip: 'Los neones magenta y azul dan gran contraste sin edición pesada.'
      },
      {
        slotIndex: 2,
        title: 'Celebración de chuza',
        poseGuide: 'Chocando los cinco en el aire con una sonrisa enorme.',
        framingGuide: 'Plano medio dinámico.',
        compositionTip: 'Aprovechen buena velocidad de obturación para congelar el choque de manos.'
      }
    ]
  },
  {
    number: 38,
    title: 'Puesta de sol en la playa o muelle',
    description: 'Caminen descalzos por la orilla o siéntense al final del muelle escuchando el sonido del agua.',
    category: 'Naturaleza',
    requiredPhotos: 3,
    slots: [
      {
        slotIndex: 1,
        title: 'Huellas en la arena',
        poseGuide: 'Caminando descalzos de la mano dejando huellas detrás.',
        framingGuide: 'Plano entero desde atrás mostrando sus pisadas en primer plano.',
        compositionTip: 'La diagonal de huellas guía la vista directo hacia ustedes.'
      },
      {
        slotIndex: 2,
        title: 'Cabello al viento',
        poseGuide: 'Uno abrazando al otro por detrás mirando hacia el mar.',
        framingGuide: 'Plano medio de perfil con tonos dorados y rosados.',
        compositionTip: 'Permitan que el viento mueva el cabello naturalmente para sensación de libertad.'
      },
      {
        slotIndex: 3,
        title: 'Reflejo en la orilla',
        poseGuide: 'De pie justo donde llega la espuma formando reflejo en la arena mojada.',
        framingGuide: 'Plano entero vertical invertido ligeramente hacia abajo.',
        compositionTip: 'Coloquen el teléfono casi al nivel de la arena para duplicar la silueta en el agua.'
      }
    ]
  },
  {
    number: 39,
    title: 'Sesión de fotos improvisada como turistas en su propia ciudad',
    description: 'Caminen por el centro histórico entrando a plazas, fuentes y callejones que normalmente pasan de largo.',
    category: 'Cultural',
    requiredPhotos: 3,
    slots: [
      {
        slotIndex: 1,
        title: 'En el callejón más bonito',
        poseGuide: 'Caminando de la mano girando la cabeza hacia la cámara entre risas.',
        framingGuide: 'Plano entero en calle empedrada o colorida.',
        compositionTip: 'Busquen calles estrechas donde las paredes de ambos lados enmarquen la toma.'
      },
      {
        slotIndex: 2,
        title: 'Frente a la fuente o monumento',
        poseGuide: 'Sentados en el borde de una fuente compartiendo un agua fresca o helado.',
        framingGuide: 'Plano medio relajado.',
        compositionTip: 'Usen regla de tercios para no tapar el monumento principal detrás.'
      },
      {
        slotIndex: 3,
        title: 'Postales urbanas',
        poseGuide: 'Posando con gafas de sol y mapa o guía en mano estilo turista.',
        framingGuide: 'Plano medio cercano divertido.',
        compositionTip: 'Pueden pedirle a un transeúnte o usar un mini trípode portátil.'
      }
    ]
  },
  {
    number: 40,
    title: 'Noche de fondue de queso o chocolate',
    description: 'Preparen fruta picada, pan artesanal y malvaviscos para sumergir alrededor de una mesa íntima.',
    category: 'Gastronomía',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Sumergiendo juntos',
        poseGuide: 'Cruzando sus tenedores de fondue sobre la olla caliente.',
        framingGuide: 'Primer plano centrado en el vapor y chocolate o queso fundido.',
        compositionTip: 'Iluminación cálida lateral resalta el brillo del chocolate derretido.'
      },
      {
        slotIndex: 2,
        title: 'Sonrisas dulces',
        poseGuide: 'Brindando con fresas cubiertas de chocolate frente a la cámara.',
        framingGuide: 'Plano medio sentado a la mesa.',
        compositionTip: 'Mantengan las velas encendidas en el fondo para profundidad cálida.'
      }
    ]
  },
  {
    number: 41,
    title: 'Armar un álbum de canciones de su historia',
    description: 'Escojan 10 canciones que definan etapas de su relación y escriban por qué cada una es especial.',
    category: 'Romántica',
    requiredPhotos: 1,
    slots: [
      {
        slotIndex: 1,
        title: 'Compartiendo audífonos',
        poseGuide: 'Cada uno usando un auricular mientras apoyan las cabezas juntas mirando la libreta de canciones.',
        framingGuide: 'Plano medio cercano en el sofá o cama.',
        compositionTip: 'Incluyan el cuaderno escrito a mano o vinilo sobre sus piernas.'
      }
    ]
  },
  {
    number: 42,
    title: 'Tarde de voluntarios o ayuda comunitaria',
    description: 'Dediquen unas horas a ayudar en un refugio animal, huerta urbana o campaña solidaria juntos.',
    category: 'Bienestar',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Manos a la obra',
        poseGuide: 'Trabajando juntos o paseando perritos del refugio con camisetas cómodas.',
        framingGuide: 'Plano medio espontáneo en acción.',
        compositionTip: 'Capten la sonrisa auténtica de hacer algo significativo en equipo.'
      },
      {
        slotIndex: 2,
        title: 'Satisfacción compartida',
        poseGuide: 'Abrazados al terminar la jornada frente al lugar.',
        framingGuide: 'Plano medio con luz natural de tarde.',
        compositionTip: 'Una foto sencilla y honesta vale más que cualquier pose ensayada.'
      }
    ]
  },
  {
    number: 43,
    title: 'Búsqueda del tesoro escrita uno para el otro',
    description: 'Escondan 5 pistas por la casa o el parque que terminen en un pequeño detalle sorpresa o nota de amor.',
    category: 'Creativa',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Leyendo una pista',
        poseGuide: 'Uno leyendo atentamente un papelito doblado mientras el otro sonríe expectante detrás.',
        framingGuide: 'Plano medio con enfoque en quien sostiene la pista.',
        compositionTip: 'Jugar con dos planos de profundidad cuenta toda la historia en un solo disparo.'
      },
      {
        slotIndex: 2,
        title: 'El premio final',
        poseGuide: 'Abrazados sosteniendo el detalle final encontrado.',
        framingGuide: 'Plano medio alegre.',
        compositionTip: 'Dejen ver algunas de las pistas recolectadas sobre la mesa.'
      }
    ]
  },
  {
    number: 44,
    title: 'Clase o degustación de café de especialidad',
    description: 'Prueben distintos métodos de extracción (V60, prensa, espresso) y descubran su perfil favorito.',
    category: 'Gastronomía',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'El arte del vertido',
        poseGuide: 'Observando de cerca cómo cae el café en la jarra de cristal.',
        framingGuide: 'Primer plano lateral de la barra de café.',
        compositionTip: 'El vapor subiendo a contraluz luce espectacular con fondo oscuro.'
      },
      {
        slotIndex: 2,
        title: 'Veredicto final',
        poseGuide: 'Cada uno sosteniendo la taza del método que más le gustó.',
        framingGuide: 'Plano medio sentado en barra.',
        compositionTip: 'Incluyan los granos o notas de cata sobre la barra.'
      }
    ]
  },
  {
    number: 45,
    title: 'Acampada en el jardín o sala (Glamping)',
    description: 'Armen una casa de campaña dentro de casa o en el jardín con sacos de dormir, linternas e historias.',
    category: 'Aventura',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Entrada de la tienda',
        poseGuide: 'Sentados en la entrada abierta de la carpa con tazas calientes y luces colgadas.',
        framingGuide: 'Plano entero frontal enmarcado por la lona de la tienda.',
        compositionTip: 'El triángulo de la puerta de la carpa forma una composición simétrica clásica.'
      },
      {
        slotIndex: 2,
        title: 'Sombras con linterna',
        poseGuide: 'Iluminándose desde abajo o haciendo figuras de sombras en la lona.',
        framingGuide: 'Plano medio nocturno creativo.',
        compositionTip: 'Usen tonos cálidos para preservar la sensación de fogata.'
      }
    ]
  },
  {
    number: 46,
    title: 'Concierto acústico o música en vivo',
    description: 'Vayan a un café concierto, plaza o teatro pequeño para escuchar música en vivo sin distracciones.',
    category: 'Nocturna',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Esperando que empiece',
        poseGuide: 'Selfie juntos en sus asientos con el escenario iluminado detrás.',
        framingGuide: 'Plano medio corto horizontal.',
        compositionTip: 'Eviten tapar el escenario centrándose ligeramente hacia un costado.'
      },
      {
        slotIndex: 2,
        title: 'Después del show',
        poseGuide: 'Saliendo del recinto tomados de la mano comentando su canción favorita.',
        framingGuide: 'Plano medio bajo las luces de la marquesina.',
        compositionTip: 'Las luces de entrada del teatro ofrecen iluminación natural ideal.'
      }
    ]
  },
  {
    number: 47,
    title: 'Hacer sushi casero juntos',
    description: 'Consigan esterilla de bambú, arroz, aguacate y salmón o pepino para enrollar sus propios makis.',
    category: 'Gastronomía',
    requiredPhotos: 3,
    slots: [
      {
        slotIndex: 1,
        title: 'Enrollando con la esterilla',
        poseGuide: 'Cuatro manos coordinadas presionando el rollo de alga nori.',
        framingGuide: 'Primer plano inclinado sobre la tabla de bambú.',
        compositionTip: 'Color verde del aguacate y blanco del arroz generan excelente contraste.'
      },
      {
        slotIndex: 2,
        title: 'Corte maestro',
        poseGuide: 'Mostrando los rollos cortados ordenados en un plato largo.',
        framingGuide: 'Plano cenital minimalista.',
        compositionTip: 'Añadan palillos cruzados en la esquina y un cuenco pequeño con soya.'
      },
      {
        slotIndex: 3,
        title: 'Choque de palillos',
        poseGuide: 'Intentando sostener una pieza cada uno con los palillos mientras se ríen.',
        framingGuide: 'Plano medio en mesa.',
        compositionTip: 'Enfoquen las piezas en los palillos o las sonrisas detrás.'
      }
    ]
  },
  {
    number: 48,
    title: 'Visitar un planetario o mirador astronómico',
    description: 'Aprendan juntos sobre galaxias lejanas y salgan sintiendo lo afortunados que son de coincidir en el universo.',
    category: 'Cultural',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Bajo la cúpula o telescopio',
        poseGuide: 'Mirando hacia arriba juntos con iluminación azulada o estelar.',
        framingGuide: 'Plano medio contrapicado.',
        compositionTip: 'El ángulo contrapicado enfatiza la bóveda celestial sobre ustedes.'
      },
      {
        slotIndex: 2,
        title: 'Recuerdo espacial',
        poseGuide: 'Abrazados frente al mural de constelaciones o maqueta de planetas.',
        framingGuide: 'Plano medio frontal.',
        compositionTip: 'Equilibren la exposición para que el fondo cósmico no quede sobreexpuesto.'
      }
    ]
  },
  {
    number: 49,
    title: 'Tarde de acuarelas al aire libre',
    description: 'Lleven libretas pequeñas de acuarela a un parque y pinten flores, nubes o el paisaje frente a ustedes.',
    category: 'Creativa',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Pincel y paisaje',
        poseGuide: 'Sosteniendo las libretas abiertas frente al paisaje real que están pintando.',
        framingGuide: 'Primer plano de los cuadernos con el parque real desenfocado detrás.',
        compositionTip: 'Alineen el horizonte de la pintura con el horizonte real para efecto creativo.'
      },
      {
        slotIndex: 2,
        title: 'Artistas en el césped',
        poseGuide: 'Sentados sobre el pasto mostrando ambas acuarelas terminadas.',
        framingGuide: 'Plano medio bajo sombra de árbol.',
        compositionTip: 'La luz filtrada entre hojas crea reflejos orgánicos muy lindos.'
      }
    ]
  },
  {
    number: 50,
    title: 'Celebrar la mitad del reto (Cita #50)',
    description: 'Han llegado a la mitad de las 100 citas: vístanse elegantes, cenen a la luz de las velas y brinden por las primeras 50 memorias.',
    category: 'Romántica',
    requiredPhotos: 4,
    slots: [
      {
        slotIndex: 1,
        title: 'Elegancia de ocasión',
        poseGuide: 'De pie elegantes antes de salir, mirándose con admiración.',
        framingGuide: 'Plano entero vertical frente a puerta o espejo.',
        compositionTip: 'Cuida que no haya objetos tirados en el suelo para una toma limpia de gala.'
      },
      {
        slotIndex: 2,
        title: 'Brindis por las 50 citas',
        poseGuide: 'Levantando las copas a la luz cálida de las velas de la mesa.',
        framingGuide: 'Plano medio sobre la mesa del restaurante o cena especial.',
        compositionTip: 'Enfoquen las copas chocando o sus miradas entre ellas.'
      },
      {
        slotIndex: 3,
        title: 'Revisando la bitácora',
        poseGuide: 'Sosteniendo el teléfono o notas recordando su cita favorita hasta ahora.',
        framingGuide: 'Plano medio lateral íntimo.',
        compositionTip: 'La luz de vela en primer plano aporta calidez dorada a los rostros.'
      },
      {
        slotIndex: 4,
        title: 'Beso de celebración',
        poseGuide: 'Beso suave en la mejilla o labios tras la cena.',
        framingGuide: 'Primer plano elegante.',
        compositionTip: 'Ideal para convertir en portada conmemorativa en plantilla Collage o Marco Clásico.'
      }
    ]
  },
  {
    number: 51,
    title: 'Aprender 10 frases en otro idioma juntos',
    description: 'Elijan un destino al que sueñen viajar y practiquen cómo pedir café y decir te amo en su idioma.',
    category: 'Cultural',
    requiredPhotos: 1,
    slots: [
      {
        slotIndex: 1,
        title: 'Tarjetas de viaje',
        poseGuide: 'Sosteniendo notas escritas a mano con las frases en el idioma elegido.',
        framingGuide: 'Plano medio divertido en mesa con mapa o globo terráqueo.',
        compositionTip: 'Enfoquen claramente las notas escritas para recordar el destino soñado.'
      }
    ]
  },
  {
    number: 52,
    title: 'Día de lluvia con pan dulce y café de olla',
    description: 'Aprovechen una tarde lluviosa para sentarse junto a la ventana viendo caer el agua sin prisas.',
    category: 'En casa',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Gotas en el cristal',
        poseGuide: 'Sus siluetas juntas detrás o junto a la ventana llena de gotas de lluvia.',
        framingGuide: 'Plano medio con enfoque en las gotas del vidrio o en sus rostros.',
        compositionTip: 'Los tonos fríos de la lluvia contrastan hermoso con el vapor tibio de las tazas.'
      },
      {
        slotIndex: 2,
        title: 'Pan caliente y manos',
        poseGuide: 'Compartiendo una pieza de pan dulce sobre una servilleta tejida.',
        framingGuide: 'Plano detalle cálido.',
        compositionTip: 'Encuadren cerca para transmitir textura suave y acogedora.'
      }
    ]
  },
  {
    number: 53,
    title: 'Hacer ejercicio o yoga en pareja',
    description: 'Prueben una rutina guiada de yoga para dos o estiramientos sincronizados y rían con los equilibrios.',
    category: 'Bienestar',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Postura en espejo',
        poseGuide: 'Sentados espalda con espalda o frente a frente sosteniendo sus antebrazos en equilibrio.',
        framingGuide: 'Plano entero lateral sobre los tapetes.',
        compositionTip: 'La simetría corporal crea líneas visuales limpias y equilibradas.'
      },
      {
        slotIndex: 2,
        title: 'Risa tras perder el equilibrio',
        poseGuide: 'Sentados riendo sobre el tapete después de intentar una postura difícil.',
        framingGuide: 'Plano medio espontáneo.',
        compositionTip: 'El mejor recuerdo del yoga en pareja siempre es la sonrisa cuando sale chueco.'
      }
    ]
  },
  {
    number: 54,
    title: 'Noche de tapas y bebidas sin alcohol creativas (Mocktails)',
    description: 'Inventen dos bebidas con frutas, hierbas y hielo picado, y pónganles el nombre de cada uno.',
    category: 'Gastronomía',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Bartenders en acción',
        poseGuide: 'Agitando el vaso mezclador o decorando los vasos con romero y rodajas de naranja.',
        framingGuide: 'Plano medio en la barra o cocina.',
        compositionTip: 'Colores cítricos y cristal brillando dan frescura instantánea a la toma.'
      },
      {
        slotIndex: 2,
        title: 'Bebidas de autor',
        poseGuide: 'Sosteniendo cada uno la bebida que diseñó para el otro.',
        framingGuide: 'Primer plano de los vasos con ustedes detrás.',
        compositionTip: 'Luz trasera resalta la transparencia y burbujas de las bebidas.'
      }
    ]
  },
  {
    number: 55,
    title: 'Visitar un pueblo mágico o localidad cercana',
    description: 'Escápense un día entero a un pueblo cercano sin itinerario rígido, solo caminando y probando dulces locales.',
    category: 'Aventura',
    requiredPhotos: 3,
    slots: [
      {
        slotIndex: 1,
        title: 'Llegada a la plaza principal',
        poseGuide: 'Frente al quiosco o iglesia de la plaza agarrados de la cintura.',
        framingGuide: 'Plano entero vertical mostrando la arquitectura colorida.',
        compositionTip: 'Usen el quiosco o arco como centro simétrico detrás de ustedes.'
      },
      {
        slotIndex: 2,
        title: 'Puertas coloniales',
        poseGuide: 'Apoyados en una puerta de madera antigua o muro colorido mirando hacia un lado.',
        framingGuide: 'Plano americano con textura de muro alrededor.',
        compositionTip: 'Busquen paredes de colores complementarios a su ropa.'
      },
      {
        slotIndex: 3,
        title: 'Recuerdo del regreso',
        poseGuide: 'Con una bolsa de dulces típicos o artesanía en la mano sonriendo cansados y felices.',
        framingGuide: 'Selfie cálido de tarde.',
        compositionTip: 'La luz de las 5-6 p.m. baña las fachadas de color miel.'
      }
    ]
  },
  {
    number: 56,
    title: 'Maratón de cocina de postres en taza (Mug Cakes)',
    description: 'En 15 minutos preparen dos sabores distintos en taza y decórenlos con helado y fruta.',
    category: 'En casa',
    requiredPhotos: 1,
    slots: [
      {
        slotIndex: 1,
        title: 'Duelo de cucharas',
        poseGuide: 'Cruzando las cucharas listo para probar el mug cake del otro.',
        framingGuide: 'Primer plano inclinado sobre ambas tazas decoradas.',
        compositionTip: 'El contraste entre taza oscura y crema batida o fruta destaca muy bien.'
      }
    ]
  },
  {
    number: 57,
    title: 'Tarde de fotografía analógica o blanco y negro',
    description: 'Salgan a caminar con la regla de tomar fotos solo en blanco y negro buscando sombras, luces y gestos.',
    category: 'Creativa',
    requiredPhotos: 3,
    slots: [
      {
        slotIndex: 1,
        title: 'Juego de sombras',
        poseGuide: 'Proyectando sus sombras tomadas de la mano sobre el pavimento o una pared.',
        framingGuide: 'Plano entero centrado en las sombras alargadas.',
        compositionTip: 'Al atardecer las sombras se alargan creando siluetas muy poéticas.'
      },
      {
        slotIndex: 2,
        title: 'Retrato clásico monocromo',
        poseGuide: 'Uno mirando a la cámara serio-suave y el otro mirándolo a él con ternura.',
        framingGuide: 'Primer plano de alto contraste.',
        compositionTip: 'Colóquense junto a una fuente lateral de luz para modelar luces y sombras en el rostro.'
      },
      {
        slotIndex: 3,
        title: 'Risa espontánea',
        poseGuide: 'Caminando hacia la cámara riendo libremente.',
        framingGuide: 'Plano medio en movimiento.',
        compositionTip: 'El blanco y negro perdona fondos con muchos elementos y destaca la emoción pura.'
      }
    ]
  },
  {
    number: 58,
    title: 'Armar su tablero de visión (Vision Board) en pareja',
    description: 'Recorten revistas o impriman metas de viajes, hogar y proyectos para pegar en una cartulina compartida.',
    category: 'Creativa',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Recortando sueños',
        poseGuide: 'Rodeados de revistas, tijeras y pegamento en el suelo de la sala.',
        framingGuide: 'Plano picado mostrando todo el material extendido.',
        compositionTip: 'Ordenen los recortes alrededor creando una escena dinámica de taller.'
      },
      {
        slotIndex: 2,
        title: 'Tablero terminado',
        poseGuide: 'Sosteniendo el tablero completo entre ambos sonriendo hacia el futuro.',
        framingGuide: 'Plano medio frontal.',
        compositionTip: 'Aseguren luz pareja sin reflejos sobre las imágenes pegadas.'
      }
    ]
  },
  {
    number: 59,
    title: 'Noche de hamburguesas gourmet caseras',
    description: 'Preparen pan brioche, cebolla caramelizada y papas sazonadas al horno para una cena estilo diner.',
    category: 'Gastronomía',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Torre de hamburguesa',
        poseGuide: 'Sosteniendo los platos con las hamburguesas altas justo antes de morder.',
        framingGuide: 'Plano medio lateral destacando las capas.',
        compositionTip: 'Un fondo oscuro hace resaltar los colores vibrantes de los ingredientes.'
      },
      {
        slotIndex: 2,
        title: 'Brindis estilo diner',
        poseGuide: 'Chocando malteadas o refrescos en vaso alto.',
        framingGuide: 'Primer plano alegre.',
        compositionTip: 'Popotes rayados o servilletas retro suman muchísimo al ambiente.'
      }
    ]
  },
  {
    number: 60,
    title: 'Visitar un acuario o mariposario',
    description: 'Caminen despacio observando medusas luminosas o mariposas posándose cerca en silencio mágico.',
    category: 'Naturaleza',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Silueta azul frente al tanque',
        poseGuide: 'Tomados de la mano mirando el gran acuario iluminado de azul profundo.',
        framingGuide: 'Plano entero de espaldas en silueta.',
        compositionTip: 'No usen flash para proteger a los animales y conservar el azul mágico.'
      },
      {
        slotIndex: 2,
        title: 'Reflejo luminoso',
        poseGuide: 'Rostros juntos mirando un estanque de medusas iluminado.',
        framingGuide: 'Plano medio cercano iluminado solo por el brillo del tanque.',
        compositionTip: 'Las luces de colores del agua bañan el rostro de forma cinematográfica.'
      }
    ]
  },
  {
    number: 61,
    title: 'Tarde de lectura de horóscopos o preguntas profundas',
    description: 'Respondan las famosas 36 preguntas para enamorarse o tarjetas de conversación profunda tomando vino o té.',
    category: 'Romántica',
    requiredPhotos: 1,
    slots: [
      {
        slotIndex: 1,
        title: 'Conversación sin prisa',
        poseGuide: 'Sentados frente a frente en el suelo con velas y tarjetas de preguntas entre ustedes.',
        framingGuide: 'Plano medio lateral íntimo.',
        compositionTip: 'Capturen una mirada genuina mientras uno escucha atentamente al otro.'
      }
    ]
  },
  {
    number: 62,
    title: 'Paseo en feria local o parque de diversiones',
    description: 'Suban a la rueda de la fortuna, ganen un peluche en los dardos y coman algodón de azúcar.',
    category: 'Aventura',
    requiredPhotos: 3,
    slots: [
      {
        slotIndex: 1,
        title: 'En la rueda de la fortuna',
        poseGuide: 'Selfie abrazados en lo más alto con todas las luces de la feria abajo.',
        framingGuide: 'Plano medio angular desde la góndola.',
        compositionTip: 'El atardecer o inicio de la noche da cielo azul intenso con luces brillantes.'
      },
      {
        slotIndex: 2,
        title: 'Algodón de azúcar',
        poseGuide: 'Compartiendo un algodón enorme tapando parte de sus caras divertidos.',
        framingGuide: 'Primer plano colorido.',
        compositionTip: 'Los tonos pastel del algodón se ven increíbles bajo luces de feria.'
      },
      {
        slotIndex: 3,
        title: 'Luces en movimiento',
        poseGuide: 'Abrazados frente al carrusel iluminado girando detrás.',
        framingGuide: 'Plano medio frontal.',
        compositionTip: 'El desenfoque de movimiento de las luces del carrusel crea un fondo soñado.'
      }
    ]
  },
  {
    number: 63,
    title: 'Escribir un cuento corto donde ambos son protagonistas',
    description: 'Alternen párrafo por párrafo escribiendo una historia de aventura, magia o romance protagonizada por ustedes.',
    category: 'Creativa',
    requiredPhotos: 1,
    slots: [
      {
        slotIndex: 1,
        title: 'Coautores en la mesa',
        poseGuide: 'Sosteniendo la libreta abierta mientras uno sostiene la pluma y ambos se ríen del giro de la trama.',
        framingGuide: 'Plano medio acogedor.',
        compositionTip: 'Pueden incluir una taza y el cuaderno en primer plano.'
      }
    ]
  },
  {
    number: 64,
    title: 'Preparar helado o paletas artesanales de fruta',
    description: 'Licúen sus frutas favoritas con yogur o crema, pongan palitos de madera y congelen sus propias paletas.',
    category: 'Gastronomía',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Llenando los moldes',
        poseGuide: 'Vertiendo la mezcla colorida con cucharas en los moldes de paleta.',
        framingGuide: 'Primer plano en cocina con fruta fresca alrededor.',
        compositionTip: 'Cortes de fresa, kiwi o mango alrededor aportan frescura visual.'
      },
      {
        slotIndex: 2,
        title: 'Brindis helado',
        poseGuide: 'Chocando las paletas ya congeladas frente al sol de la tarde.',
        framingGuide: 'Primer plano con sus sonrisas detrás.',
        compositionTip: 'Tomen la foto rápido antes de que empiecen a derretirse.'
      }
    ]
  },
  {
    number: 65,
    title: 'Tarde en una obra de teatro o stand-up comedy',
    description: 'Arréglense un poco más de lo normal y disfruten reír juntos o emocionarse con una función en vivo.',
    category: 'Cultural',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'En el vestíbulo del teatro',
        poseGuide: 'Posando elegantes sosteniendo los boletos de entrada.',
        framingGuide: 'Plano medio vertical.',
        compositionTip: 'Las lámparas cálidas de los vestíbulos teatrales favorecen mucho los retratos.'
      },
      {
        slotIndex: 2,
        title: 'Comentarios en el café',
        poseGuide: 'Conversando sobre la obra tras salir de la función.',
        framingGuide: 'Plano medio espontáneo.',
        compositionTip: 'Una foto relajada captura la vibra de salida nocturna.'
      }
    ]
  },
  {
    number: 66,
    title: 'Desayuno picnic en la cajuela del auto',
    description: 'Estacionen frente a un valle, lago o colina, abran la cajuela con mantas y coman fruta con vistas panorámicas.',
    category: 'Aventura',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Patas colgando con vistas',
        poseGuide: 'Sentados de espaldas en la cajuela abierta mirando el paisaje con sus pies colgando.',
        framingGuide: 'Plano entero desde atrás mostrando la panorámica completa.',
        compositionTip: 'Enmarquen la escena usando la puerta levantada de la cajuela como marco superior.'
      },
      {
        slotIndex: 2,
        title: 'Café con paisaje',
        poseGuide: 'Brindando con termos de café sentados entre los cojines.',
        framingGuide: 'Plano medio lateral.',
        compositionTip: 'Luz matinal suave evita sombras fuertes debajo de la cajuela.'
      }
    ]
  },
  {
    number: 67,
    title: 'Limpieza y renovación creativa de un rincón de casa',
    description: 'Reorganicen juntos un estante, cuelguen fotos nuevas o cambien la distribución de su rincón favorito.',
    category: 'En casa',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Colgando recuerdos',
        poseGuide: 'Uno sosteniendo un cuadro o guirnalda en la pared mientras el otro dirige desde atrás.',
        framingGuide: 'Plano entero de la habitación.',
        compositionTip: 'Muestren el proceso colaborativo en movimiento.'
      },
      {
        slotIndex: 2,
        title: 'Resultado frente al rincón',
        poseGuide: 'Sentados orgullosos frente a su nuevo espacio terminado.',
        framingGuide: 'Plano medio amplio.',
        compositionTip: 'Enciendan una lámpara cálida para lucir el nuevo ambiente.'
      }
    ]
  },
  {
    number: 68,
    title: 'Noche de astronomía con app de constelaciones',
    description: 'Acuéstense sobre una manta mirando el cielo nocturno identificando planetas y estrellas con una app astronómica.',
    category: 'Nocturna',
    requiredPhotos: 1,
    slots: [
      {
        slotIndex: 1,
        title: 'Apuntando al cielo',
        poseGuide: 'Recostados cabeza con cabeza señalando juntos hacia las estrellas.',
        framingGuide: 'Plano medio lateral con cielo nocturno o crepuscular encima.',
        compositionTip: 'La hora crepuscular (20 min tras el atardecer) permite ver rostro y estrellas.'
      }
    ]
  },
  {
    number: 69,
    title: 'Ruta de murales y arte urbano',
    description: 'Busquen los murales más coloridos de su ciudad y fotografíense interactuando con cada obra.',
    category: 'Cultural',
    requiredPhotos: 3,
    slots: [
      {
        slotIndex: 1,
        title: 'Color gigante',
        poseGuide: 'De pie tomados de la mano centrados frente a un mural vibrante.',
        framingGuide: 'Plano entero con el mural cubriendo todo el fondo.',
        compositionTip: 'Vistan tonos neutros (blanco, negro o mezclilla) para no competir con los colores del muro.'
      },
      {
        slotIndex: 2,
        title: 'Interactuando con el arte',
        poseGuide: 'Imitando la pose o mirando hacia un personaje pintado en la pared.',
        framingGuide: 'Plano americano creativo.',
        compositionTip: 'Alineen sus posiciones con la composición del artista urbano.'
      },
      {
        slotIndex: 3,
        title: 'Caminando frente al muro',
        poseGuide: 'Caminando de perfil pasando frente a otro mural mientras se ríen.',
        framingGuide: 'Plano medio en movimiento.',
        compositionTip: 'Disparen en ráfaga para lograr zancada natural.'
      }
    ]
  },
  {
    number: 70,
    title: 'Armar velas aromáticas caseras',
    description: 'Derritan cera de soya, agreguen esencia de vainilla o lavanda y personalicen el frasco con sus iniciales.',
    category: 'Creativa',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Vertiendo la cera',
        poseGuide: 'Uno sosteniendo el frasco con la mecha centrada y el otro vertiendo la cera tibia.',
        framingGuide: 'Primer plano de las manos trabajando en equipo.',
        compositionTip: 'Un fondo limpio de cocina resalta la transparencia de la cera.'
      },
      {
        slotIndex: 2,
        title: 'Primera llama encendida',
        poseGuide: 'Sosteniendo ambos las velas ya sólidas y encendidas cerca de sus rostros.',
        framingGuide: 'Plano medio en luz tenue.',
        compositionTip: 'Apaguen luces fuertes para que la flama ilumine cálidamente sus sonrisas.'
      }
    ]
  },
  {
    number: 71,
    title: 'Día de campo en bicicleta con flores frescas',
    description: 'Pasen por una florería de barrio, armen un pequeño ramo de flores silvestres y lleven pan recién horneado.',
    category: 'Naturaleza',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Ramo en la canasta',
        poseGuide: 'Uno sosteniendo el ramo envuelto en papel kraft junto al manubrio.',
        framingGuide: 'Primer plano luminoso de las flores y manos.',
        compositionTip: 'El papel kraft y flores amarillas o lavanda lucen preciosos con luz de mañana.'
      },
      {
        slotIndex: 2,
        title: 'Retrato floral',
        poseGuide: 'Abrazados sosteniendo el ramo entre los dos con sonrisas naturales.',
        framingGuide: 'Plano medio con fondo verde desenfocado.',
        compositionTip: 'Sitúen el ramo ligeramente debajo de los rostros para equilibrar peso visual.'
      }
    ]
  },
  {
    number: 72,
    title: 'Noche de cocina italiana y pasta fresca',
    description: 'Preparen fetuccini o ñoquis desde cero con música italiana clásica y salsa pomodoro casera.',
    category: 'Gastronomía',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Formando los ñoquis o pasta',
        poseGuide: 'Cortando la masa sobre la tabla enharinada juntos.',
        framingGuide: 'Plano medio inclinado mostrando la masa y utensilios.',
        compositionTip: 'Tomen una foto mientras espolvorean harina para capturar textura.'
      },
      {
        slotIndex: 2,
        title: 'La escena de la pasta',
        poseGuide: 'Comiendo del mismo plato o enrollando espagueti con el tenedor mirándose divertidos.',
        framingGuide: 'Plano medio cálido en mesa con mantel de cuadros o lino.',
        compositionTip: 'Una botella con vela o albahaca fresca en primer plano completa la atmósfera.'
      }
    ]
  },
  {
    number: 73,
    title: 'Caminata fotográfica buscando corazones ocultos',
    description: 'Salgan a caminar buscando formas de corazón naturales en hojas, piedras, nubes o café y coleccionen sus hallazgos.',
    category: 'Romántica',
    requiredPhotos: 3,
    slots: [
      {
        slotIndex: 1,
        title: 'Primer corazón encontrado',
        poseGuide: 'Sosteniendo una hoja o piedra con forma de corazón entre los dedos de ambos.',
        framingGuide: 'Primer plano macro o detalle.',
        compositionTip: 'Usen el cielo o calle desenfocada de fondo para destacar la forma.'
      },
      {
        slotIndex: 2,
        title: 'Corazón en el entorno',
        poseGuide: 'Señalando juntos un corazón hallado en la corteza, nube o acera.',
        framingGuide: 'Plano medio incluyendo sus rostros asombrados.',
        compositionTip: 'Coloquen el hallazgo en un tercio de la imagen y a ustedes en el otro.'
      },
      {
        slotIndex: 3,
        title: 'Corazón con sus manos',
        poseGuide: 'Formando juntos un corazón frente al atardecer o lugar favorito del paseo.',
        framingGuide: 'Plano medio con contraluz suave.',
        compositionTip: 'Cierren bien el gesto con ambos dedos para una silueta clara.'
      }
    ]
  },
  {
    number: 74,
    title: 'Visitar una granja, viñedo o huerto local',
    description: 'Recojan fresas, manzanas o recorran hileras de cultivo aprendiendo de productores locales.',
    category: 'Naturaleza',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Entre hileras del huerto',
        poseGuide: 'Caminando entre las hileras verdes con una canasta en el brazo.',
        framingGuide: 'Plano entero usando las líneas de plantas como perspectiva.',
        compositionTip: 'Pónganse justo al centro del pasillo natural para simetría perfecta.'
      },
      {
        slotIndex: 2,
        title: 'Cosecha del día',
        poseGuide: 'Mostrando la canasta llena de fruta fresca recién recogida.',
        framingGuide: 'Plano medio sonriente.',
        compositionTip: 'Sombreros de paja o camisas claras armonizan increíble con tonos tierra y verde.'
      }
    ]
  },
  {
    number: 75,
    title: 'Tarde de cine mudo musicalizado por ustedes',
    description: 'Pongan una película muda o sin volumen en TV e improvisen los diálogos de los personajes haciendo voces.',
    category: 'En casa',
    requiredPhotos: 1,
    slots: [
      {
        slotIndex: 1,
        title: 'Doblaje en vivo',
        poseGuide: 'Sentados en el sillón gesticulando dramáticamente mientras doblan una escena.',
        framingGuide: 'Plano medio con el televisor en blanco y negro visible de lado.',
        compositionTip: 'La exageración teatral de sus gestos hará inolvidable esta foto.'
      }
    ]
  },
  {
    number: 76,
    title: 'Desayuno en la cama versión brunch dominical',
    description: 'Preparen huevos benedictinos o chilaquiles, jugo recién exprimido y lean juntos su sección favorita.',
    category: 'Gastronomía',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Brindis de jugo de naranja',
        poseGuide: 'Chocando vasos altos junto a la mesa soleada del domingo.',
        framingGuide: 'Plano medio lleno de luz matinal.',
        compositionTip: 'Aprovechen rayos de sol entrando en diagonal para sombras limpias.'
      },
      {
        slotIndex: 2,
        title: 'Platos listos',
        poseGuide: 'Sosteniendo los tenedores listos sobre la mesa colorida.',
        framingGuide: 'Plano cenital con periódico, flores o tazas.',
        compositionTip: 'Dejen ver colores vivos de fruta y salsa sobre platos blancos.'
      }
    ]
  },
  {
    number: 77,
    title: 'Paseo en kayak o tabla de paddle al atardecer',
    description: 'Naveguen en aguas tranquilas viendo cómo el cielo cambia de naranja a violeta reflejado en el agua.',
    category: 'Aventura',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Equilibrio en el agua',
        poseGuide: 'Sentados o de pie sobre la tabla o bote chocando los puños.',
        framingGuide: 'Plano amplio desde la orilla o cámara segura.',
        compositionTip: 'El agua en calma multiplica los colores del atardecer.'
      },
      {
        slotIndex: 2,
        title: 'Regreso a la orilla',
        poseGuide: 'Cargando el remo juntos con ropa mojada y gran sonrisa.',
        framingGuide: 'Plano americano con luz residual cálida.',
        compositionTip: 'Capten gotas de agua o brillo húmedo para autenticidad.'
      }
    ]
  },
  {
    number: 78,
    title: 'Escribir una lista de 20 cosas que admiran del otro',
    description: 'En una tarde tranquila, lean por turnos cada punto mirándose a los ojos sin interrumpir.',
    category: 'Romántica',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Escuchando con emoción',
        poseGuide: 'Uno leyendo su hoja mientras el otro sostiene su mano emocionado.',
        framingGuide: 'Plano medio cercano enfocado en las expresiones de ternura.',
        compositionTip: 'La luz suave de tarde crea un ambiente íntimo y sincero.'
      },
      {
        slotIndex: 2,
        title: 'Las dos listas juntas',
        poseGuide: 'Sus manos sosteniendo ambos papeles doblados junto a un abrazo.',
        framingGuide: 'Primer plano de las listas con abrazo desenfocado detrás.',
        compositionTip: 'Pueden guardar las hojas físicas dentro de la funda de la bitácora.'
      }
    ]
  },
  {
    number: 79,
    title: 'Noche de tacos caseros con barra de salsas',
    description: 'Preparen al menos tres guisos y tres salsas distintas con tortillas calientes, limón y cilantro.',
    category: 'Gastronomía',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Armando el taco perfecto',
        poseGuide: 'Sirviendo salsa sobre los tacos sostenidos en la mano.',
        framingGuide: 'Primer plano colorido de las manos y cazuelas detrás.',
        compositionTip: 'Mucha textura y color: rojo, verde y dorado lucen irresistibles.'
      },
      {
        slotIndex: 2,
        title: 'Brindis con limón y sal',
        poseGuide: 'Sosteniendo un taco en una mano y agua fresca en la otra.',
        framingGuide: 'Plano medio sonriendo a la mesa.',
        compositionTip: 'Encuadren con buen ángulo a la altura de la mesa.'
      }
    ]
  },
  {
    number: 80,
    title: 'Visita a un parque de esculturas o jardín zen',
    description: 'Caminen en calma observando piedra, agua y arena rastrillada, dejando el estrés fuera del recinto.',
    category: 'Bienestar',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Cruce del puente de madera',
        poseGuide: 'Caminando despacio uno junto al otro sobre un puente sobre estanque koi.',
        framingGuide: 'Plano entero amplio reflejado en el agua.',
        compositionTip: 'El equilibrio entre verde, piedra y agua transmite paz inmediata.'
      },
      {
        slotIndex: 2,
        title: 'Pausa contemplativa',
        poseGuide: 'Sentados en banca de piedra mirando el jardín en silencio.',
        framingGuide: 'Plano medio de tres cuartos.',
        compositionTip: 'Dejen bastante espacio negativo alrededor para sensación zen.'
      }
    ]
  },
  {
    number: 81,
    title: 'Armar un terrario eterno en frasco de cristal',
    description: 'Coloquen piedras, carbón, musgo y pequeñas plantas en un frasco de vidrio como micro-mundo compartido.',
    category: 'Creativa',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Capas de tierra y musgo',
        poseGuide: 'Acomodando el musgo dentro del frasco usando pinzas largas o cuchara.',
        framingGuide: 'Primer plano lateral a través del cristal.',
        compositionTip: 'Luz trasera muestra claramente las capas de piedra, tierra y verde.'
      },
      {
        slotIndex: 2,
        title: 'El micro-mundo listo',
        poseGuide: 'Sosteniendo el frasco terminado entre las manos de ambos.',
        framingGuide: 'Plano medio cercano enfocado en el terrario.',
        compositionTip: 'Limpien bien el vidrio por fuera antes de hacer el disparo.'
      }
    ]
  },
  {
    number: 82,
    title: 'Noche de jazz o música instrumental en un bar tranquilo',
    description: 'Siéntense en una mesa pequeña de esquina escuchando improvisación en vivo con luz tenue.',
    category: 'Nocturna',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Luz ámbar de club',
        poseGuide: 'Apoyados en la mesita escuchando cerca el uno del otro.',
        framingGuide: 'Plano medio íntimo con lámpara de mesa cálida.',
        compositionTip: 'Ajusten exposición hacia abajo para mantener la atmósfera nocturna elegante.'
      },
      {
        slotIndex: 2,
        title: 'Banda en el fondo',
        poseGuide: 'Brindando suavemente con el escenario desenfocado detrás.',
        framingGuide: 'Plano medio corto.',
        compositionTip: 'El dorado de los instrumentos de viento aporta un tono clásico precioso.'
      }
    ]
  },
  {
    number: 83,
    title: 'Día de lluvia de ideas de sus próximos 10 viajes',
    description: 'Extiendan un mapamundi, marquen con pines o notas 10 lugares que quieran conocer juntos y presupuesten el primero.',
    category: 'Romántica',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Señalando el mapa',
        poseGuide: 'Cada uno señalando con el dedo un destino soñado diferente sobre el mapa.',
        framingGuide: 'Plano cenital de sus brazos y el mapamundi extendido.',
        compositionTip: 'Coloquen notas adhesivas de colores en las ciudades elegidas.'
      },
      {
        slotIndex: 2,
        title: 'Promesa de pasaporte',
        poseGuide: 'Posando con el mapa en mano sonriendo emocionados.',
        framingGuide: 'Plano medio horizontal.',
        compositionTip: 'La iluminación cálida de mesa convierte el momento en película de aventura.'
      }
    ]
  },
  {
    number: 84,
    title: 'Tarde de bolos de madera en el jardín o petanca en el parque',
    description: 'Jueguen un partido relajado al aire libre bajo los árboles con limonada fresca.',
    category: 'Aventura',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Lanzamiento decisivo',
        poseGuide: 'Uno en postura de lanzamiento y el otro observando expectante detrás.',
        framingGuide: 'Plano entero rasante al césped.',
        compositionTip: 'Coloquen la cámara baja cerca de la meta para perspectiva dramática.'
      },
      {
        slotIndex: 2,
        title: 'Empate amistoso',
        poseGuide: 'Chocando vasos de limonada sentados sobre el pasto.',
        framingGuide: 'Plano medio relajado.',
        compositionTip: 'Tonos verdes y amarillos frescos de tarde.'
      }
    ]
  },
  {
    number: 85,
    title: 'Preparen su propia tabla de charcutería artística',
    description: 'Diseñen una tabla bonita con frutas, nueces, panecillos, mermelada y quesos formando flores o figuras.',
    category: 'Gastronomía',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Diseño en proceso',
        poseGuide: 'Colocando las uvas y nueces con cuidado artístico sobre la tabla.',
        framingGuide: 'Primer plano de las manos trabajando.',
        compositionTip: 'Alternen texturas suaves y crujientes para que visualmente luzca abundante.'
      },
      {
        slotIndex: 2,
        title: 'Obra comestible lista',
        poseGuide: 'Sosteniendo la tabla completa entre ambos antes de probar.',
        framingGuide: 'Plano cenital o tres cuartos.',
        compositionTip: 'Luz natural lateral destaca los colores de moras, higos y quesos.'
      }
    ]
  },
  {
    number: 86,
    title: 'Caminata al anochecer con linternas o farolillos',
    description: 'Den una vuelta por un parque arbolado o sendero seguro al caer la noche disfrutando el frescor nocturno.',
    category: 'Nocturna',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Luz entre los árboles',
        poseGuide: 'Sosteniendo un farolillo o luz cálida entre ambos iluminando el camino.',
        framingGuide: 'Plano entero en sendero nocturno.',
        compositionTip: 'El punto cálido del farol en medio de tonos azul noche genera contraste mágico.'
      },
      {
        slotIndex: 2,
        title: 'Cerca de la luz',
        poseGuide: 'Rostros juntos iluminados suavemente por la lámpara portátil.',
        framingGuide: 'Primer plano íntimo.',
        compositionTip: 'Eviten luces blancas frías; usen tono ámbar para suavizar la piel.'
      }
    ]
  },
  {
    number: 87,
    title: 'Intercambio de libros usados anotados por ustedes',
    description: 'Lean primero un libro corto cada uno subrayando frases y dejándose notas al margen, y luego intercámbienlo.',
    category: 'Cultural',
    requiredPhotos: 1,
    slots: [
      {
        slotIndex: 1,
        title: 'Notas al margen',
        poseGuide: 'Sosteniendo los libros abiertos mostrando sus apuntes con post-its de colores.',
        framingGuide: 'Plano medio en cafetería o sillón.',
        compositionTip: 'Los marcadores de colores asomando por los bordes cuentan la dedicación del detalle.'
      }
    ]
  },
  {
    number: 88,
    title: 'Tarde de juegos retro (Consola clásica o arcade)',
    description: 'Compitan en carreras de karts o cooperen para pasar niveles de videojuegos nostálgicos de dos jugadores.',
    category: 'En casa',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Concentración extrema',
        poseGuide: 'Inclinados hacia adelante con los controles en mano en la curva final.',
        framingGuide: 'Plano medio lateral viendo sus rostros y los controles.',
        compositionTip: 'Disparen en plena carrera para capturar gestos genuinos de tensión divertida.'
      },
      {
        slotIndex: 2,
        title: '¡Victoria en equipo!',
        poseGuide: 'Levantando ambos controles en señal de triunfo.',
        framingGuide: 'Plano medio frontal.',
        compositionTip: 'Luz de neón o lámpara de color detrás del televisor añade estética gamer.'
      }
    ]
  },
  {
    number: 89,
    title: 'Visitar un mercado de flores temprano por la mañana',
    description: 'Despierten temprano para caminar entre pasillos infinitos de flores frescas y elegir un ramo para su casa.',
    category: 'Naturaleza',
    requiredPhotos: 3,
    slots: [
      {
        slotIndex: 1,
        title: 'Pasillo de girasoles o rosas',
        poseGuide: 'Caminando entre cubetas llenas de flores oliendo las que más les gusten.',
        framingGuide: 'Plano entero en perspectiva de pasillo.',
        compositionTip: 'El estallido de color alrededor los enmarcará de forma espectacular.'
      },
      {
        slotIndex: 2,
        title: 'Eligiendo el ramo',
        poseGuide: 'Uno sosteniendo dos opciones de flores para que el otro decida.',
        framingGuide: 'Plano medio espontáneo.',
        compositionTip: 'Luz fresca de mañana evita colores saturados artificiales.'
      },
      {
        slotIndex: 3,
        title: 'Con el ramo elegido',
        poseGuide: 'Abrazados sosteniendo el ramo grande envuelto.',
        framingGuide: 'Plano medio sonriente.',
        compositionTip: 'Un fondo liso a la salida del mercado destacará todavía más las flores.'
      }
    ]
  },
  {
    number: 90,
    title: 'Preparen su propia pizza de frutas o crepa dulce gigante',
    description: 'Cierren el día preparando crepas finas rellenas de crema de avellana, plátano, fresas y nuez.',
    category: 'Gastronomía',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Volteando la crepa',
        poseGuide: 'Uno sosteniendo la sartén concentrado y el otro animando al lado.',
        framingGuide: 'Plano medio dinámico en la cocina.',
        compositionTip: 'Tomen varias fotos rápidas mientras doblan o sirven la crepa.'
      },
      {
        slotIndex: 2,
        title: 'Lluvia de azúcar glass',
        poseGuide: 'Espolvoreando azúcar glass con colador sobre las crepas listas.',
        framingGuide: 'Primer plano con contraluz lateral para ver caer el azúcar.',
        compositionTip: 'El polvo blanco suspendido sobre fondo oscuro luce como fotografía profesional.'
      }
    ]
  },
  {
    number: 91,
    title: 'Día de playa, alberca o río sin prisas',
    description: 'Lleven toallas grandes, bloqueador, fruta fría y pasen el día flotando en el agua y leyendo bajo la sombrilla.',
    category: 'Naturaleza',
    requiredPhotos: 3,
    slots: [
      {
        slotIndex: 1,
        title: 'Bajo la sombrilla',
        poseGuide: 'Descansando lado a lado con gafas de sol y sombreros.',
        framingGuide: 'Selfie picado relajado sobre las toallas.',
        compositionTip: 'Las sombras de la sombrilla protegen de entrecerrar los ojos por el sol.'
      },
      {
        slotIndex: 2,
        title: 'En el agua',
        poseGuide: 'Sosteniéndose en el agua con salpicaduras y risas.',
        framingGuide: 'Plano medio al nivel del agua.',
        compositionTip: 'Protejan el teléfono y disparen en ráfaga para congelar gotas brillantes.'
      },
      {
        slotIndex: 3,
        title: 'Atardecer salado',
        poseGuide: 'Envueltos juntos en una misma toalla viendo caer la tarde.',
        framingGuide: 'Plano medio de espaldas o perfil.',
        compositionTip: 'Los tonos dorados sobre la piel húmeda lucen radiantes.'
      }
    ]
  },
  {
    number: 92,
    title: 'Noche de trivia sobre su propia relación',
    description: 'Preparen 15 preguntas cada uno ("¿qué ropa llevaba en nuestra segunda cita?", "¿cuál es mi canción secreta?") y pónganse a prueba.',
    category: 'En casa',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Pizarrón o libreta de respuestas',
        poseGuide: 'Mostrando simultáneamente sus respuestas escritas en papelitos o pizarrón.',
        framingGuide: 'Plano medio frontal divertido.',
        compositionTip: 'Asegúrense de que la letra sea gruesa para que se alcance a leer en la foto.'
      },
      {
        slotIndex: 2,
        title: 'Celebrando el empate',
        poseGuide: 'Abrazados riendo después de descubrir cuánto se conocen.',
        framingGuide: 'Plano medio cálido.',
        compositionTip: 'Pueden anotar la puntuación final en la esquina de la nota.'
      }
    ]
  },
  {
    number: 93,
    title: 'Recorrido por una librería de libros antiguos',
    description: 'Exploren pasillos con olor a papel antiguo y busquen una edición curiosa o postal vintage.',
    category: 'Cultural',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Columnas de libros',
        poseGuide: 'Uno buscando en lo alto de un estante mientras el otro le sostiene libros abajo.',
        framingGuide: 'Plano entero vertical aprovechando los libreros altos.',
        compositionTip: 'Las líneas verticales y tonos cálidos crean ambiente literario clásico.'
      },
      {
        slotIndex: 2,
        title: 'Postal antigua',
        poseGuide: 'Observando juntos una postal o libro antiguo recién hallado.',
        framingGuide: 'Primer plano inclinado sobre sus manos.',
        compositionTip: 'Luz suave de lámpara de lectura realza las páginas amarillentas.'
      }
    ]
  },
  {
    number: 94,
    title: 'Clase o tarde de alfarería o cerámica',
    description: 'Prueben el torno de barro o pinten dos tazas de cerámica blanca para usarlas todos los días en su desayuno.',
    category: 'Creativa',
    requiredPhotos: 3,
    slots: [
      {
        slotIndex: 1,
        title: 'Manos en el barro o pinceles',
        poseGuide: 'Trabajando lado a lado concentrados en dar forma o pintar su taza.',
        framingGuide: 'Plano medio en el taller.',
        compositionTip: 'El taller lleno de piezas detrás crea un contexto artesanal encantador.'
      },
      {
        slotIndex: 2,
        title: 'Detalle de las dos tazas',
        poseGuide: 'Colocando las dos piezas juntas con sus diseños complementarios.',
        framingGuide: 'Primer plano con poca profundidad de campo.',
        compositionTip: 'Alineen los dibujos o iniciales que pintaron para que miren al frente.'
      },
      {
        slotIndex: 3,
        title: 'Sonrisas manchadas',
        poseGuide: 'Mostrando las manos llenas de barro o pintura frente a sus rostros.',
        framingGuide: 'Plano medio divertido.',
        compositionTip: 'El contraste de la cerámica clara y sus sonrisas es oro puro.'
      }
    ]
  },
  {
    number: 95,
    title: 'Despedir el día en un columpio o hamaca compartida',
    description: 'Encuentren un parque tranquilo con columpios o una hamaca doble y balancéense conversando sin mirar la hora.',
    category: 'Naturaleza',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Columpios paralelos',
        poseGuide: 'Impulsándose al mismo tiempo en columpios vecinos tomándose de la mano en el punto más alto.',
        framingGuide: 'Plano entero lateral con cielo abierto.',
        compositionTip: 'Usen ángulo bajo contrapicado para que parezca que vuelan entre árboles.'
      },
      {
        slotIndex: 2,
        title: 'En reposo',
        poseGuide: 'Sentados tranquilos mirando hacia un lado conversando.',
        framingGuide: 'Plano medio sereno.',
        compositionTip: 'Las cadenas del columpio enmarcan verticalmente de manera natural.'
      }
    ]
  },
  {
    number: 96,
    title: 'Preparen su propia tabla de degustación de mieles, mermeladas y pan',
    description: 'Compren panes artesanales distintos y disfruten una merienda lenta comparando combinaciones dulces y saladas.',
    category: 'Gastronomía',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Hilo de miel',
        poseGuide: 'Uno dejando caer miel sobre una rebanada que sostiene el otro.',
        framingGuide: 'Primer plano iluminado por ventana lateral.',
        compositionTip: 'La luz atravesando la miel dorada la hace brillar como ámbar.'
      },
      {
        slotIndex: 2,
        title: 'Merienda compartida',
        poseGuide: 'Sentados disfrutando con tazas de té o café.',
        framingGuide: 'Plano medio acogedor.',
        compositionTip: 'Tonos tostados y beige dan mucha calidez editorial.'
      }
    ]
  },
  {
    number: 97,
    title: 'Noche de cartas de agradecimiento mutuo',
    description: 'Antes de dormir, escríbanse un agradecimiento específico por algo pequeño que el otro hizo esta semana.',
    category: 'Romántica',
    requiredPhotos: 1,
    slots: [
      {
        slotIndex: 1,
        title: 'Abrazo agradecido',
        poseGuide: 'Abrazados suavemente sosteniendo la tarjeta en la mano detrás de la espalda del otro.',
        framingGuide: 'Plano medio cercano enfocado en la mano con la carta y el abrazo.',
        compositionTip: 'El detalle de la carta sobre la espalda abrazada cuenta toda la emoción.'
      }
    ]
  },
  {
    number: 98,
    title: 'Ver salir la luna llena en un lugar abierto',
    description: 'Consulten el calendario lunar, lleven sillas plegables o manta y vean aparecer la luna enorme en el horizonte.',
    category: 'Nocturna',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Horizonte lunar',
        poseGuide: 'Sentados abrazados de espaldas frente a la salida de la luna.',
        framingGuide: 'Plano entero amplio con cielo limpio.',
        compositionTip: 'Apenas sale por el horizonte, la luna conserva tonos dorados y tamaño aparente mayor.'
      },
      {
        slotIndex: 2,
        title: 'Silueta bajo la luna',
        poseGuide: 'De perfil tocando sus frentes con la luz lunar reflejada.',
        framingGuide: 'Plano medio romántico.',
        compositionTip: 'Trípode estable es clave para nitidez nocturna sin ruido excesivo.'
      }
    ]
  },
  {
    number: 99,
    title: 'Repasar las 98 fotos anteriores juntos',
    description: 'Preparen su bebida favorita, abran su Bitácora de Amor y recorran desde la cita #1 hasta la #98 recordando anécdotas.',
    category: 'Romántica',
    requiredPhotos: 2,
    slots: [
      {
        slotIndex: 1,
        title: 'Viaje por los recuerdos',
        poseGuide: 'Acurrucados en el sofá mirando juntos la pantalla o impresiones de sus citas pasadas.',
        framingGuide: 'Plano medio íntimo sobre el hombro o lateral.',
        compositionTip: 'Dejen ver algunas impresiones o la pantalla con la bitácora abierta.'
      },
      {
        slotIndex: 2,
        title: 'Mirada de complicidad',
        poseGuide: 'Apartando la vista de los recuerdos para mirarse sonriendo con orgullo.',
        framingGuide: 'Primer plano cálido.',
        compositionTip: 'La emoción genuina de ver todo lo recorrido hará especial esta toma.'
      }
    ]
  },
  {
    number: 100,
    title: 'La Gran Cita #100: Renovación de promesas y cena inolvidable',
    description: 'Cierren el reto de las 100 citas celebrando en grande: vuelvan a un lugar simbólico o organicen su cena soñada, brinden por su historia y escriban el inicio de sus próximas 100 aventuras.',
    category: 'Romántica',
    requiredPhotos: 4,
    slots: [
      {
        slotIndex: 1,
        title: 'Camino a la cita #100',
        poseGuide: 'Caminando tomados de la mano arreglados para su gran celebración.',
        framingGuide: 'Plano entero con paso firme y miradas cómplices.',
        compositionTip: 'Busquen un pasillo, escalinata o calle iluminada con profundidad.'
      },
      {
        slotIndex: 2,
        title: 'Brindis de triunfo',
        poseGuide: 'Chocando copas en la mesa de gala con una gran sonrisa.',
        framingGuide: 'Plano medio con velas, flores y detalles festivos.',
        compositionTip: 'Ubiquen la mesa limpia y usen luces cálidas para bokeh festivo.'
      },
      {
        slotIndex: 3,
        title: 'El beso de las 100 citas',
        poseGuide: 'Un abrazo apretado y beso celebrando haber completado toda la bitácora.',
        framingGuide: 'Primer plano emotivo.',
        compositionTip: 'Capten manos en el rostro o cintura para reforzar cercanía.'
      },
      {
        slotIndex: 4,
        title: 'Hacia el próximo capítulo',
        poseGuide: 'Sosteniendo juntos un letrero o tarjeta que diga "100/100" y una sonrisa mirando adelante.',
        framingGuide: 'Plano medio frontal conmemorativo.',
        compositionTip: 'Ideal para exportar en tamaño A4 con plantilla Marco Clásico o Cuadrícula como cuadro de recuerdo.'
      }
    ]
  }
];

module.exports = DATES_100;
