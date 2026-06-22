/**
 * STORY_DATA — Grafo dirigido del libro-juego "Supervivencia Alienígena".
 * Texto extraído del documento tfm.md, limpiado de marcas [cite].
 *
 * Cada nodo tiene:
 *   id          — Identificador único
 *   titulo      — Título del capítulo / sección
 *   texto       — Array de párrafos narrativos
 *   opciones    — Array de { texto, siguienteId, setMerienda? }
 *   esFinal     — true si es un final de la historia
 *   esExito     — true si es un final exitoso
 *   icono       — Emoji decorativo para la cabecera
 *   autoEvaluar — si es true el motor evaluará la merienda al entrar
 */

const STORY_DATA = {

  /* ================================================================
     CAPÍTULO 1 — PÁGINAS 1, 2 y 3
     Los extraterrestres interrumpen el partido de fútbol
     ================================================================ */
  cap1_patio: {
    id: "cap1_patio",
    titulo: "Capítulo 1: Los extraterrestres interrumpen el partido de fútbol",
    icono: "⚽",
    texto: [
      "Quedaban cinco minutos y el marcador señalaba 2 - 2. La afición animaba con energía desde las gradas y yo miraba al equipo, intentando recordarles por telepatía que ese partido era el más importante de la temporada. El más importante de nuestras vidas. El último partido del curso. 6A contra 6B. Teníamos que ganar. Teníamos que marcharnos al instituto por todo lo alto. Siempre nos recordarían.",
      "El balón me dio en la espalda.\n\n— ¡Laia! Despierta, que estás empanada.",
      "Recuperé el control del balón y corrí campo a través en dirección de la portería contraria. Mari Mar, la profe de matemáticas, me animaba desde un costado, intentando que los del equipo contrario no notaran que yo era su favorita. Sonreí y corrí un poco más. Ya casi estaba. Levanté la vista del balón. Álex corría por la banda derecha y me sonreía, agitando los brazos.\n\n— ¡Asegura el tiro! —chilló, desde fuera del área.",
      "Me preparé para chutar. Era la oportunidad de hacer historia. 6B llevaba sin ganar desde que mi hermano mayor se fue al instituto, pero eso era porque no tenían a la mayor goleadora de la temporada.",
      "No me dio tiempo a marcar, porque el suelo empezó a vibrar con fuerza.\n\n— ¡Terremoto! —gritó alguien.",
      "El balón rodó hacia la portería y cruzó la red, pero a nadie le importó. El suelo temblaba y el cielo se había vuelto oscuro como la noche. Noté a Alex a mi lado y me agarré de su mano para no caerme de morros. Olisqueé el aire y arrugué la nariz.\n\n— ¿No te huele a tostada quemada?\n\nPero Álex no me prestaba atención.\n\n— ¿Qué... qué es eso? —susurró, señalando hacia arriba. Estaba pálido, como cuando le tocaba salir a la pizarra y no se sabía la respuesta.",
      "Sobre el tejado del gimnasio, las nubes se habían abierto en un círculo perfecto, como un agujero negro. De su interior descendió un objeto gigantesco, liso y de un color negro tan brillante que parecía tragarse la luz del sol.\n\n— Una nave espacial —susurré—. Álex, una invasión alienígena ha interrumpido el partido más importante del año.",
      "Todo el patio estaba en silencio. De reojo vi al resto de nuestros compañeros de clase y a los de quinto, que se apelotonaban en una esquina contra el muro. Puse los ojos en blanco: ¿No sabían que en caso de ataque extraterrestre era muy importante que no te acorralaran? Pero eran más pequeños que nosotros, no eran tan listos, tendríamos que protegerlos.",
      "Tiré de la tela del pantalón de mi mejor amigo.\n\n— Podemos huir al comedor —dije y señalé la ventana entreabierta en el edificio a nuestra derecha.\n— ¿Ahora?",
      "La base de la nave espacial parpadeó con una luz roja intensa y empezó a sonar un zumbido, como un enjambre de abejas enfurecido. Un ejército de pequeños robots del tamaño de balones de fútbol empezaron a sobrevolar el patio, escaneando todo con sus ojos brillantes y eléctricos.\n\n¡BEEEEEEEEEEEP!",
      "Por fin sonaba la alarma de incendios. La vez que Álex y yo quemamos un trozo de papel en el baño sonó mucho antes. La voz de la directora sonó por los altavoces del colegio de forma distorsionada.\n\n— ¡Alerta general! ¡Todo el mundo al edificio principal! ¡No os quedéis en el patio! ¡Seguid las indicaciones de vuestros profe...!\n\nLa megafonía se apagó con un chispazo que me hizo taparme los oídos. El caos estalló como en una película. Todos los alumnos empezaron a correr hacia las puertas, pero yo me quedé bloqueada.",
      "Los drones o los robots o lo que fueran comenzaron a soltar un gas verdoso que a todas luces tenía que ser tóxico. Pobres los alumnos de quinto, atrapados en aquella esquina.\n\n— ¡Corre! —Álex me pegó un tirón de la sudadera—. ¡Laia! Vamos al comedor.\n\nEl gas se expandió por el patio y vi cómo derrumbaba a cualquier persona que lo rozara.",
      "Montse y Mar se desmayaron antes de llegar a la puerta. La profe de inglés, el de gimnasia y algunos que no reconocí, ya estaban en el suelo.\n\nLa ventana del comedor estaba cerca. Unos segundos de correr y estaríamos a salvo. El gas no iba a tardar en alcanzarnos.\n\n— ¡Tenemos que ayudarles! —chillé, para que Álex pudiese escucharme.\n— ¡Tenemos que salvarnos! —me respondió él.",
      "Tus decisiones acaban de empezar. El juego por la supervivencia ha comenzado."
    ],
    opciones: [
      {
        texto: "🏃 Correr por el patio para intentar ayudar a tus compañeros y profesores",
        siguienteId: "fin_ayudar_patio"
      },
      {
        texto: "🚪 Ponerte a salvo en el comedor con Álex para que los robots alienígenas no te pillen",
        siguienteId: "cap2_comedor"
      }
    ],
    esFinal: false,
    esExito: false
  },

  /* ----------------------------------------------------------------
     FIN — Ayudar en el patio (Página 4)
     ---------------------------------------------------------------- */
  fin_ayudar_patio: {
    id: "fin_ayudar_patio",
    titulo: "Corres por el patio para intentar ayudar a tus compañeros y profesores",
    icono: "💜",
    texto: [
      "No hice caso a Álex. Él siempre había sido un poco más miedoso que yo, pero teníamos que ayudar a nuestros amigos. Dejé que él se escondiera en el comedor y yo eché a correr hacia la otra punta del patio.",
      "Ya había mucha gente desmayada, toda la que había seguido las órdenes de ir hacia el edificio principal. Los drones movían sus ojos buscando a los que aún quedaban despiertos y soltaban más gas tóxico sobre ellos. Tenía que hacer algo, tenía que ayudarles.",
      "De repente lo olí. Olía igual que cuando papá preparaba ese mejunje de coliflor y puerro que tanto odiaba. Me tapé la nariz pero no fui lo suficientemente rápida. Me empezó a entrar sueño y las piernas me fallaron.",
      "Justo antes de desmayarme, pensé que tendría que haber hecho caso a Alex. Ahora no podría salvar a nadie."
    ],
    mensajeFinal: "El gas alienígena ha podido contigo. Regresa a la decisión anterior y elige con cabeza.",
    opciones: [],
    esFinal: true,
    esExito: false
  },

  /* ================================================================
     CAPÍTULO 2 — PÁGINAS 5, 6 y 7
     Ningún adulto que pueda prohibirnos comer chuches
     ================================================================ */
  cap2_comedor: {
    id: "cap2_comedor",
    titulo: "Capítulo 2: Ningún adulto que pueda prohibirnos comer chuches",
    icono: "🍽️",
    texto: [
      "Álex tenía razón. El gas parecía muy tóxico y si nos alcanzaba a nosotros también, no habría nadie que pudiese pedir ayuda. Hice un esprint hasta la ventana del comedor, donde mi mejor amigo ya me esperaba, y escalamos hasta dentro.\n\n— Lo siento, tomatera —dije, mientras aplastaba las plantas de las macetas para coger impulso.",
      "Caímos de golpe sobre las baldosas sucias del comedor. ¿Habrían frotado bien el pegote de puré de patatas que se le había caído a Miriam el día anterior? Me puse de pie asqueada y Álex cerró la ventana de golpe, incluso con el pestillo, justo cuando el humo verde llegaba al cristal exterior.\n\n— Estamos a salvo —suspiró él, aliviado.\n— Estamos atrapados —repliqué yo.",
      "Las luces de emergencia del comedor parpadearon y se apagaron, dejándonos a oscuras con la poca luz que entraba por la ventana. Uno de los robots nos miraba desde fuera y, aunque no se lo dije a Álex, sentí un poco de miedo de que entrara y nos atrapara.",
      "El comedor era largo, estaba lleno de mesas rectangulares. La nuestra era la del fondo, porque los profes nos tenían apartados a los más \"alborotadores\". Eso era lo que decían siempre de los más divertidos. Había una puerta metálica que separaba el comedor de la cocina y se escuchaban ruidos muy extraños al otro lado.\n\n— ¿Y ahora qué? —preguntó Álex.",
      "Me quedé unos segundos pensando, mordisqueándome el interior del moflete hasta que la boca me supo a sangre y paré.\n\n— Tenemos que pedir ayuda al exterior.\n— ¿Cómo vamos a hacer eso?\n— Oye, Álex, piensa un poco tú también —me quejé. El corazón me golpeaba el pecho como una pandereta—. No lo sé.\n\nUn ruido sospechoso salió de mi amigo.",
      "— Perdón, es que tengo mucha hambre y no puedo pensar con hambre. Ahora por culpa de la invasión alienígena nos hemos quedado sin merienda.\n\nFue como cuando en los dibujos animados se encendía una bombilla encima de la cabeza de los personajes. Los dos abrimos mucho los ojos y chillamos a la vez:\n\n— ¡La merienda!",
      "Las cajas con la merienda todavía estaban apiladas en una esquina del comedor, listas para cuando ganásemos el partido. Porque de no ser por los extraterrestres, hubiésemos ganado el partido seguro.\n\n— Si vamos a salvar el mundo, creo que podemos merendar primero.\n\nÁlex me miraba casi como si me pidiera permiso. Justo en ese momento, mi tripa también rugió.\n\n— Una merienda rápida y después vemos cómo llegar al edificio principal. Desde allí seguro que podemos pedir ayuda.",
      "Nos abalanzamos sobre la comida como dos animales hambrientos. Era la última merienda del curso y parecía una fiesta.\n\nEn la primera caja encontramos el tesoro: bolsas y bolsas de gominolas brillantes y con tan buena pinta que se me hizo la boca agua. La segunda caja no decepcionó tampoco: unas bolsas de patatas fritas, demasiado pequeñas para mi gusto, que también hicieron que la tripa me rugiera de nuevo. En la tercera caja había paquetes de galletas, de mis favoritas, con chispas de chocolate. Y en la última caja unas bolsitas con quesitos y fuet que me dieron ganas de comerme de un bocado.",
      "— Cuántas opciones para elegir —dijo Álex, moviendo los ojos de una caja a otra sin saber qué coger—. Creo que voy a comerme una de cada.\n\nLe di un golpe en el brazo antes de que lo hiciera.\n\n— No seas bestia. Si lo mezclamos todo nos va a doler la tripa, como nos pasó en tu cumpleaños cuando untamos patatas fritas en zumo de piña.\n\nÁlex resopló, pero sabía que yo tenía razón.\n\n— No puedo elegir, elige tú. Pero yo me guardaré más en los bolsillos para después."
    ],
    opciones: [
      {
        texto: "🍬 Eliges las gominolas",
        siguienteId: "warn_gominolas",
        setMerienda: "gominolas"
      },
      {
        texto: "🥔 Eliges las patatas fritas",
        siguienteId: "cap3_cocina",
        setMerienda: "patatas"
      },
      {
        texto: "🍪 Eliges las galletas",
        siguienteId: "cap3_cocina",
        setMerienda: "galletas"
      },
      {
        texto: "🧀 Eliges el queso con el fuet",
        siguienteId: "cap3_cocina",
        setMerienda: "queso"
      }
    ],
    esFinal: false,
    esExito: false
  },

  /* ----------------------------------------------------------------
     ADVERTENCIA GOMINOLAS (Página 8)
     ---------------------------------------------------------------- */
  warn_gominolas: {
    id: "warn_gominolas",
    titulo: "Eliges las gominolas",
    icono: "🍬",
    texto: [
      "Me paseé por las cajas unos segundos hasta decidir.\n\n— ¡Gominolas! —anuncié, cogiendo una bolsa de chuches con forma de ositos—. Azúcar puro, mi madre siempre me dice que eso me pone como loca y ahora mismo nos irá bien.",
      "Álex asintió emocionado y se metió casi toda la bolsa de golpe en la boca, al igual que yo.",
      "Al principio fue fantástico: la energía me recorrió el cuerpo de golpe y sentí que podría repetir el examen de educación física de nuevo y sacar un diez en la prueba de correr. Pero tan rápido como me había subido, el efecto del azúcar se esfumó en un parpadeo, dejándome el estómago igual de vacío y una sensación de cansancio horrible.",
      "— Creo que no ha sido la mejor elección para enfrentarnos a un ejército de robots extraterrestres —me quejé. Tenía la tripa igual de vacía que antes de comerme las gominolas.\n— Venga, elige otra cosa —me respondió Álex."
    ],
    opciones: [
      {
        texto: "🥔 Eliges las patatas fritas",
        siguienteId: "cap3_cocina",
        setMerienda: "patatas"
      },
      {
        texto: "🍪 Eliges las galletas",
        siguienteId: "cap3_cocina",
        setMerienda: "galletas"
      },
      {
        texto: "🧀 Eliges el queso con el fuet",
        siguienteId: "cap3_cocina",
        setMerienda: "queso"
      }
    ],
    esFinal: false,
    esExito: false
  },

  /* ================================================================
     CAPÍTULO 3 — PÁGINAS 9 y 10
     Asalto a la cocina
     ================================================================ */
  cap3_cocina: {
    id: "cap3_cocina",
    titulo: "Capítulo 3: Asalto a la cocina",
    icono: "👨‍🍳",
    texto: [
      "Nos comimos la merienda con pausa pero sin prisa, como diría mi madre. Con la punta de la lengua pesqué las migas que se me quedaron en los labios y terminé de tragar. La tripa me había dejado de rugir y parecía que Álex también. Nos guardamos un poco más de comida en los bolsillos por si acaso y nos pusimos de pie.\n\n— ¿Y ahora qué?\n\nEsa sería la pregunta que más se iba a repetir en toda la tarde.",
      "— ¿Te acuerdas de la puerta que hay en el suelo de la cocina? —le pregunté. La que vimos el día que nos colamos para robar bizcocho.\n— Shhhhh, no lo digas en voz alta.\n\nPuse los ojos en blanco.\n\n— Álex, estamos solos. Pues mi hermano me contó que él y sus amigos usaban esa puerta para ir desde las clases hasta el comedor y escaparse al patio sin que nadie los pillara. Creo que podemos intentar escapar por ahí.\n— Vale —accedió él—. Pero en la cocina hay drones seguro, los estoy escuchando.\n— Iremos con cuidado.",
      "Dimos un par de pasos hacia la puerta metálica de la cocina, pero nunca llegamos a tocar el picaporte. Un estruendo brutal nos hizo encogernos de hombros.\n\n¡BRRRRRRRRRRRRRRRRR!",
      "Justo en el centro del comedor, un poco a nuestras espaldas, el techo empezó a agrietarse. Una especie de sierra metálica giratoria, salida de la nada, atravesó el material duro y empezó a soltar polvo sobre las mesas de comedor. Menos mal que no era la hora de la comida, porque se habría estropeado todo.",
      "A través del agujero, asomó el ojo rojo y brillante uno de los robots que habíamos visto en el patio. Parecía sangre, pero solo eran luces y cables eléctricos que zumbaban como el ordenador viejo que teníamos en casa. El ojo escaneó todo el comedor. ¡Nos estaba buscando!",
      "La sierra hizo más grande el agujero hasta que el robot entero pudo entrar por el hueco, haciendo girar unas pinzas metálicas. El pánico nos congeló. Álex a mi lado parecía casi haber dejado de respirar.",
      "Era cuestión de tiempo que nos atrapara. Teníamos unos segundos contados para tomar una decisión."
    ],
    opciones: [
      {
        texto: "🏃‍♂️ Corres a la puerta de la cocina con todas tus fuerzas y antes de que el dron pueda atraparte, empujas de ella hasta que se abre y cruzas",
        siguienteId: "cap4a_correr"
      },
      {
        texto: "🫣 Te escondes debajo de una de las mesas del comedor y esperas a que el dron, que no os encuentra, se vuelva a marchar para entrar a la cocina",
        siguienteId: "cap4b_esconderse"
      }
    ],
    esFinal: false,
    esExito: false
  },

  /* ================================================================
     CAPÍTULO 4 — RUTA A: CORRER (Páginas 11 y 12)
     ================================================================ */
  cap4a_correr: {
    id: "cap4a_correr",
    titulo: "Capítulo 4: Los extraterrestres se han hecho unas patatas fritas",
    icono: "💨",
    texto: [
      "No me lo pensé dos veces y agarré a Álex de la sudadera, empujándolo a correr conmigo hacia la puerta metálica. En el momento en el que el robot notó que nos movíamos, se giró hacia nosotros y comenzó a pitar. Por supuesto que nos había pillado.",
      "El robot empezó a acercarse hacia nosotros, con las pinzas extendidas y moviéndolas en un intento de atraparnos. Por los pelos las esquivé una vez, y Álex también se libró al tropezarse con una de las sillas. Aceleré un poco más y llegamos a la puerta derrapando sobre las baldosas.",
      "Empujé la manilla con todas mis fuerzas, pero estaba durísima. Álex me ayudó, apoyando todo el cuerpo contra el metal hasta que, con un crujido, la puerta cedió y caímos de bruces al suelo del otro lado.\n\n— ¡Rápido!",
      "Cerramos de un portazo y atrapamos una de las pinzas del robot, que se soltó con un sonido metálico aterrador. Nos enderezamos de un salto, pensando que habíamos escapado de lo peor y sin darnos cuenta de que el reto acababa de empezar.",
      "La cocina estaba llena de humo.\n\n— Se está quemando algo —me susurró Álex.\n\nPero no parecía que hubiese fuego por ninguna parte. Me di cuenta de que a pesar de que los robots nos buscaban por la cocina, no podían vernos gracias a ese humo.\n\n— ¿De dónde viene? —pregunté yo.",
      "Álex me señaló la enorme freidora a nuestra izquierda que parecía haber cortocircuitado y que era la fuente de ese humo gris y espeso que olía a rayos. Además, me fijé en los hilitos de gas verde que se colaban por las ventanas viejas y mal cerradas de la cocina. Si no éramos rápidos, íbamos a terminar como nuestros amigos del patio.\n\nMe tapé la nariz y la boca con la manga de la sudadera.",
      "— ¡La trampilla está al otro lado! —tosió Álex—. Hay que ir como cuando hicimos el simulacro, agachados por el suelo.",
      "Nos pusimos a gatas para avanzar arrastrándonos por el suelo, pero en cuanto doblé la espalda, mi cuerpo protestó. Había sido una tonta, tendría que haber hecho caso a lo que decía la entrenadora siempre, pero nos habíamos puesto a correr justo después de engullir la merienda y mi estómago protestaba. Un calambre terminó de tirarme al suelo y me empezó a doler mucho en el costado. No quería que nos pillaran pero me dolía mucho.",
      "— ¡Laia! ¿Qué te pasa? —susurró Álex, asustado al ver que me detenía. ¿Te ha pillado el gas extraterrestre?\n\nAgité la cabeza para negarlo.\n\n— Creo que se me ha cortado la digestión.",
      "El dron del fondo empezó a girar hacia donde nos encontrábamos. Nos habría escuchado hablar. El dolor en el estómago era insoportable, pero no podía dejar que nos pillaran."
    ],
    opciones: [
      {
        texto: "🛑 Paras unos segundos para respirar, aunque te arriesgas a que el dron te pille, hasta que te duele un poco menos",
        siguienteId: "cap4a_parar"
      },
      {
        texto: "😤 No hay tiempo para parar, el dron se está acercando, sigues con el dolor e intentas ir lo más rápido posible",
        siguienteId: "fin_calambre"
      }
    ],
    esFinal: false,
    esExito: false
  },

  /* ----------------------------------------------------------------
     FIN — No parar (calambre) — Página 15
     ---------------------------------------------------------------- */
  fin_calambre: {
    id: "fin_calambre",
    titulo: "No hay tiempo para parar",
    icono: "⚡",
    texto: [
      "Me clavé los dedos en la tripa, justo donde sentía el pinchazo del calambre. Jope, qué mala suerte. No podíamos rendirnos, teníamos que contactar con el exterior. Tenía la boca pastosa, como cuando me despertaba por las mañanas, y la frente empapada de sudor.\n\n— Laia, creo que tenemos que descansar unos segundos.\n— No tenemos tiempo. Nos van a pillar.",
      "Me puse en pie a medias, medio doblada como una anciana por culpa del calambre de la tripa e intenté hacer un esprint rápido hacia el final de la cocina. Álex intentó agarrarme de la sudadera para frenarme, pero ya era tarde.",
      "El humo negro me picaba en los ojos y el dolor en el estómago era punzante como si me estuvieran clavando una aguja todo el tiempo. No había dado ni dos pasos cuando me enganché con el asa de una cacerola gigante que había caído al suelo.\n\n¡CLANG! ¡CLONG! ¡RATATATATANG!\n\n— ¡Laia, cuidado!",
      "La cacerola salió rodando por las baldosas, chocando contra las patas de la mesa de metal y haciendo un ruido digno de una orquesta de percusión desafinada. El zumbido del robot se convirtió en un pitido agudo y enfurecido. No tardó ni un segundo en girarse hacia nosotros.",
      "La que había liado. Su foco rojo nos apuntó directamente y tuve que cerrar los ojos para que no me molestara. Sus pinzas mecánicas se abrieron listas para el ataque. Intenté reaccionar, pero el calambre en el estómago atacó justo en ese momento y tropecé con la tapa de una sartén.",
      "El robot se plantó delante de nosotros en un parpadeo. No había nada que hacer."
    ],
    mensajeFinal: "Tu estómago colapsado no te ha dejado moverte con agilidad y el ruido os ha delatado. Tendrás que empezar de nuevo y pensar mejor tus elecciones.",
    opciones: [],
    esFinal: true,
    esExito: false
  },

  /* ----------------------------------------------------------------
     RUTA A — Parar, avanzar, saltar dron (Páginas 13 y 14)
     ---------------------------------------------------------------- */
  cap4a_parar: {
    id: "cap4a_parar",
    titulo: "Paras unos segundos para respirar",
    icono: "🤸",
    texto: [
      "Me clavé los dedos en la tripa, justo donde sentía el pinchazo del calambre. Jope, qué mala suerte. No podíamos rendirnos, teníamos que contactar con el exterior. Tenía la boca pastosa, como cuando me despertaba por las mañanas, y la frente empapada de sudor.\n\n— Laia, creo que tenemos que descansar unos segundos.\n— No tenemos tiempo.\n— Solo un poco —insistió—. Un rato pequeño a ver si se te pasa y podemos seguir.",
      "No teníamos tiempo, nos iban a pillar y el gas nos dormiría y... Intenté contener una mueca de dolor, pero a medida que pasaba el tiempo me daba cuenta de que cada vez me molestaba menos. A ver si era verdad que Álex había prestado atención en clase...",
      "El zumbido de los drones por encima de nuestras cabezas me estaba poniendo muy nerviosa. Álex se mantenía en silencio pero vi cómo arrugaba la nariz.\n\n— Tengo que estornudar.\n\nNegué con la cabeza rápido.\n\n— No lo hagas. Nos van a pillar.\n— No puedo aguantar —se quejó. Le brillaban los ojos de las lágrimas de intentar aguantarse el estornudo.\n\nSe tapó la boca y el estornudo sonó casi como el hipo, pero fue suficiente para que los robots se pusieran alerta.",
      "— Álex, ya me encuentro mejor, tenemos que seguir o nos van a pillar.\n— Lo siento.",
      "Volvimos a retomar el camino, a gatas, centímetro a centímetro. Todavía me dolía un poco. Uno de los drones que patrullaba la cocina pasó a apenas dos metros de nosotros. Su luz roja barrió el suelo, iluminando los cordones de mis zapatillas. Me quedé tan quieta que juraría que mi corazón dejó de latir durante unos segundos. El robot emitió un zumbido, sospechando algo, pero seguimos avanzando con calma y sin hacer ni un ruido y pasó de largo.",
      "Arrastrándome como un caracol y aguantando las ganas de quejarme, logré recorrer los últimos metros. El calambre empezó a aflojar justo cuando ya teníamos la trampilla delante. Lo habíamos logrado por los pelos, pero la celebración iba a tener que esperar. Delante de la puerta, como un guarda, uno de los robots escaneaba la cocina.",
      "Álex se giró hasta que quedamos con las frentes casi pegadas.\n\n— Vamos a tener que saltar por encima.\n— No vamos a poder —se quejó él.\n— Álex, hemos llegado hasta aquí, y eres el que más salta de la clase. Vamos a poder.\n— Vamos a poder —repitió, aunque no parecía terminar de creérselo del todo.",
      "¿Qué has tomado de merienda antes?"
    ],
    opciones: [],
    esFinal: false,
    esExito: false,
    autoEvaluar: true
  },

  /* ================================================================
     CAPÍTULO 4 — RUTA B: ESCONDERSE (Páginas 16, 17 y 18)
     ================================================================ */
  cap4b_esconderse: {
    id: "cap4b_esconderse",
    titulo: "Capítulo 4: Los extraterrestres se han hecho unas patatas fritas",
    icono: "🫣",
    texto: [
      "Nos lanzamos de cabeza debajo de la mesa rectangular más cercana, arrastrándonos hasta la esquina para que fuera más difícil vernos. Reconocí las marcas de rotulador de cuando Álex y yo dibujamos a nuestros compañeros de clase unos cursos atrás.\n\n— ¡Mira! Es nuestra mesa.",
      "Álex se rió, sacándose un bolígrafo del pantalón y garabateando lo que parecía el robot que nos estaba persiguiendo.\n\n— Si salimos de esta y salvamos el mundo, siempre estará dibujado en esta mesa.",
      "Sonreí y me pegué las rodillas al pecho, escondiendo la cara para que no se me escuchara respirar. Álex imitó mi postura y él también cerró los ojos con fuerza. Yo no, por si veía aparecer el dron poder estar alerta.",
      "Escuchamos cómo el robot terminaba de entrar en el comedor, chocando contra las sillas. Podía ver el reflejo de la luz roja de su ojo, como un escáner. Aparté el pie cuando ese haz de luz pasó a pocos centímetros de mi zapatilla. Odiaba jugar al escondite por eso mismo: el tiempo iba tan lento allí escondida, sin poder moverme.",
      "Pasaron unos minutos que parecieron mil años. Al final, el robot se rindió. Sonó un chasquido, como una lata abriéndose, y escuchamos cómo salía del comedor por el mismo agujero del techo para seguir buscando fuera. Esperamos unos segundos más hasta asegurarnos de que el silencio era total. Entonces, salimos de debajo de la mesa gateando, con el corazón en la garganta.\n\n— Por los pelos —dijo Álex, aliviado.\n— Qué miedo —confirmé yo. Pensé que nos encontraría.",
      "Nos acercamos a la puerta de la cocina, que tuvimos que empujar entre los dos para abrir. La cocina estaba llena de humo.\n\n— Se está quemando algo —me susurró Álex.\n\nPero no parecía que hubiese fuego por ninguna parte. Me di cuenta de que a pesar de que los robots nos buscaban por la cocina, no podían vernos gracias a ese humo.\n\n— ¿De dónde viene? —pregunté yo.",
      "Álex me señaló la enorme freidora a nuestra izquierda que parecía haber cortocircuitado y que era la fuente de ese humo gris y espeso que olía a rayos. Además, me fijé en los hilitos de gas verde que se colaban por las ventanas viejas y mal cerradas de la cocina. Si no éramos rápidos, íbamos a terminar como nuestros amigos del patio.\n\nMe tapé la nariz y la boca con la manga de la sudadera.\n\n— ¡La trampilla está al otro lado! —tosió Álex—. Hay que ir como cuando hicimos el simulacro, agachados por el suelo.",
      "Nos agachamos por completo. Álex iba delante y parecía una lagartija. Como nos habíamos quedado un buen rato escondidos debajo de la mesa, me había dado tiempo hasta a hacer la digestión de la merienda y no me pasó como la vez que jugué un partido justo después de comer macarrones. Todavía me acordaba, puaj.",
      "Los drones volaban sobre nuestras cabezas pero el humo nos protegía. Yo intentaba no respirar demasiado para no toser y delatar nuestra posición. Un dron se paró sobre nosotros. ¿Nos había pillado?\n\n— Me siento como en una película —susurró Álex, y se me escapó un poco la risa.",
      "Aguanté la respiración y Álex también dejó de moverse. Al no escuchar nada más, el robot retomó su guardia y nosotros seguimos nuestro camino. Avanzamos con toda la calma que podíamos, esquivando las sartenes caídas y las manchas de grasa, deslizándose como espías bajo la densa nube de humo negro.",
      "— ¡La trampilla!\n\nEfectivamente, frente a nosotros, a unos pocos metros, la puertecita metálica del suelo que nos llevaría a los sótanos. Pero no todo iba a ser tan perfecto. Delante de la puerta, como un guarda, uno de los robots escaneaba la cocina.",
      "Álex se giró hasta que quedamos con las frentes casi pegadas.\n\n— Vamos a tener que saltar por encima.\n— No vamos a poder —se quejó él.\n— Álex, hemos llegado hasta aquí, y eres el que más salta de la clase. Vamos a poder.\n— Vamos a poder —repitió, aunque no parecía terminar de creérselo del todo.",
      "¿Qué has tomado de merienda antes?"
    ],
    opciones: [],
    esFinal: false,
    esExito: false,
    autoEvaluar: true
  },

  /* ================================================================
     DESENLACES SEGÚN MERIENDA
     ================================================================ */

  /* ---- Galletas → ÉXITO directo (Página 22) ---- */
  desenlace_galletas: {
    id: "desenlace_galletas",
    titulo: "¡Las galletas!",
    icono: "🍪",
    texto: [
      "— Venga, a la de tres —dije yo.\n— Uno, dos y... ¡tres!",
      "Saltamos a la vez, cogiendo todo el impulso posible. Las galletas con chispas de chocolate habían sido la elección perfecta: sentía la energía recorriendo mis músculos, firme y constante. Los hidratos de carbono complejos habían tenido tiempo de llegar a mi sangre y cada fibra de mi cuerpo respondía.",
      "Volamos por encima del robot con la agilidad de dos gatos. El dron intentó girarse, pero ya era tarde. Aterricé limpiamente al otro lado y Álex cayó a mi lado con una sonrisa enorme.",
      "Tiramos de la trampilla y esta vez la puerta cedió sin problemas. Nos colamos por el agujero oscuro y cruzamos los dedos para no partirnos ningún hueso.\n\nEstábamos a salvo. De momento.",
      "Al fondo del pasadizo subterráneo, una luz parpadeaba. Corrimos hacia ella y encontramos una puerta que daba al exterior del colegio. Al otro lado, las sirenas de los coches de policía y bomberos llenaban el aire.\n\n¡Lo habíamos logrado! 🎉"
    ],
    mensajeFinal: "Las galletas te han dado la energía que necesitabas. ¡Has escapado del colegio!",
    opciones: [],
    esFinal: true,
    esExito: true
  },

  /* ---- Patatas / Queso → Sin fuerzas, dilema trampilla (Página 19) ---- */
  desenlace_fuerza: {
    id: "desenlace_fuerza",
    titulo: "Sin fuerzas para saltar",
    icono: "😰",
    texto: [
      "— Venga, a la de tres —dije yo.\n— Uno, dos y... ¡tres!",
      "Saltamos a la vez, cogiendo todo el impulso posible, pero en el aire noté que me faltaban las fuerzas. Conseguí esquivar el cuerpo del dron de milagro, rozando su carcasa metálica, y caí de malas maneras sobre la trampilla, golpeándome la rodilla. Álex aterrizó a mi lado, jadeando también.",
      "No tenía hambre, la merienda había surtido efecto, pero me sentía sin fuerzas.\n\n— Creo que tendríamos que habernos comido las galletas —me quejé.",
      "Hice memoria de lo que habíamos dado en clase. Iban a hacer falta horas para que los nutrientes de mi merienda llegaran a mi sangre y yo necesitaba toda la fuerza cuanto antes. Ya de ya.",
      "Intenté tirar de la puerta de la trampilla, pero mis brazos eran como de gelatina. Álex se unió a mí para intentar abrir la puerta pero entre los dos apenas conseguimos moverla unos milímetros.\n\n— ¡Laia, muévete! ¡El bicho se está girando! —Álex estaba atacado de los nervios.",
      "El robot reorientó su ojo rojo hacia nosotros y sus pinzas empezaron a zumbar con fuerza. Teníamos que abrir esa trampilla como fuera y solo nos quedaba tiempo para un último intento."
    ],
    opciones: [
      {
        texto: "💪 Paras unos segundos para intentar recuperar fuerzas y vuelves a intentarlo",
        siguienteId: "fin_fuerza_bruta"
      },
      {
        texto: "🥄 Decides no parar y usar una cuchara para hacer palanca",
        siguienteId: "exito_cuchara"
      }
    ],
    esFinal: false,
    esExito: false
  },

  /* ---- FIN — Fuerza bruta (Página 20) ---- */
  fin_fuerza_bruta: {
    id: "fin_fuerza_bruta",
    titulo: "Paras unos segundos para intentar recuperar fuerzas",
    icono: "💀",
    texto: [
      "— Respiramos hondo y lo volvemos a intentar —le dije a Álex.\n\nÁlex miraba nervioso al robot que ya se preparaba para atacarnos.\n\n— Vale, entre los dos.",
      "Ambos nos agarramos a la manilla de la puerta con toda la fuerza que podíamos reunir. Álex se colgó de mi sudadera para hacer más peso y el pobre tiraba tanto que parecía que se iba a quedar sin brazos.\n\n— Creo que se mueve un poco —dijo, pero no sonaba nada convencido.",
      "Nada de nada. Sentía los músculos como si fueran de juguete, completamente agotados. Mi cuerpo todavía estaba intentando procesar la merienda y no parecía querer colaborar. Las manos se me escurrieron y Álex y yo nos caímos de culo contra el suelo, jadeando y sin una pizca de fuerza.",
      "El robot se abalanzó sobre nosotros. Sus pinzas mecánicas se abrieron listas para el ataque. Intenté reaccionar, pero el calambre en el estómago atacó justo en ese momento y tropecé con la tapa de una sartén. El robot se plantó delante de nosotros en un parpadeo. No había nada que hacer."
    ],
    mensajeFinal: "La fuerza bruta no sirve de nada si tus músculos no tienen combustible. Tendrás que empezar de nuevo y pensar mejor tus elecciones.",
    opciones: [],
    esFinal: true,
    esExito: false
  },

  /* ---- ÉXITO — Cuchara (Página 21) ---- */
  exito_cuchara: {
    id: "exito_cuchara",
    titulo: "Decides no parar y usar una cuchara para hacer palanca",
    icono: "🥄",
    texto: [
      "Mi fuerza no daba para más y Álex tampoco parecía estar mucho mejor. Tendríamos que cambiar de estrategia.\n\n— Laia, detrás de ti —me señaló.",
      "Me giré en dirección de la encimera que había a mi espalda. Al principio no entendí a qué se refería, pero enseguida lo vi claro. Alargué el brazo hacia la mesa y agarré la enorme cuchara de metal de servir la sopa que se tambaleaba en el borde.\n\n— ¡Alex, ayúdame! ¡Haz fuerza aquí! —metí el mango plano de la cuchara por la rendija de la trampilla, justo al lado del cierre que no se movía ni un poquito.",
      "Me apoyé con todo mi cuerpo en el extremo de la cuchara y Álex se tiró encima de mí para empujar juntos.\n\n¡Bingo! La cuchara funcionó a la perfección como una palanca y multiplicó nuestra fuerza para tirar de la trampilla. La compuerta cedió con un sonoro chasquido y se levantó lo justo para que pudiéramos meter los dedos, empujarla y abrir el hueco.",
      "La pinza del robot pasó rozándome el pelo recogido en una coleta, pero fuimos más rápidos que sus cables eléctricos. Nos colamos por el agujero oscuro como si fuéramos dos sacos de patatas y cruzábamos los dedos para no partirnos ningún hueso.",
      "Estábamos a salvo. De momento. 🎉"
    ],
    mensajeFinal: "Tu ingenio y una buena cuchara os han salvado. ¡Has escapado del colegio!",
    opciones: [],
    esFinal: true,
    esExito: true
  }
};
