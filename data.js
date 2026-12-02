const CONFIG = {
  usarContrasena: false,
  contrasena: "1234",
};

const CALENDARIO_DATA = [
  {
    dia: 1,
    tipo: "foto",
    titulo: "Empieza diciembre ❤️",
    imagen: "assets/fotos/foto1.jpg",
    pieFoto: "Nuestro sexto diciembre juntos",
    texto: "Mi vida, quiero que tengas un pedacito de mí cada día de este mes.\nLa distancia jamás será pretexto para hacerte sentir valiosa y amada.\n Este mes (y para siempre), yo seré tu lugar seguro, no tienes que fingir que todo está bien, solo se trata de estar juntos y tener el mejor diciembre de nuestras vidas.",
    spotifyEmbed: "https://open.spotify.com/embed/track/4Y7al9WLC7c3qU4e5gDiNv?utm_source=generator&si=3728537240f74ce3"
  },
  {
    dia: 2,
    tipo: "video",
    titulo: "Hola!",
    texto: "Te dejo un pequeño video, no she hablar en cámara, jeje",
    video: "assets/videos/saludo.mp4"
  },
  {
    dia: 3,
    tipo: "carta",
    titulo: "Lo que veo en ti cuando no puedes verlo",
    texto: "Mi Ambar,\n\nHoy quiero escribirte sobre eso que habita en ti, y que, en los días que pesan demasiado no puedes ver con claridad.\n\nSé que este año ha sido el más pesado y revelador emocionalmente, arrebatandote las ganas e incluso la esperanza de un mejor panorama. Pero si pudiera prestarte mis ojos por un instante, no verías a alguien pérdida; verías a una mujer extraordinaria. \n\nNo te exijas tener todo resuelto hoy, todo pasa, te lo prometo amour, y espero que con mi ayuda, compañía, amor y acudiendo a eso que te da miedo retomar, juntos pondremos rumbo a todo esto que te espanta todos los días y no te deja ser feliz.\n\nLo que más admiro de ti no es únicamente la luz que irradias cuando todo está bien, sino la capacidad y fuerza con la que afrontas cualquier cosa incluso cuando estás cansada.\n Tienes un don único: la capacidad de crear belleza con tus manos, de ponerle alma, detalle y arte a lo que tocas, y de transformar una imagen de Full Metal Alchemist en algo que despierta emociones. Esa esencia tuya no desaparece en los días nublados; sigue intacta, jamás dudes de quien eres. Tu existencia le da razón a todo lo que hago.\n\nAunque hoy nos separen kilómetros y horas de carretera en esa maldita México-QRO, quiero que esto que hice pueda ser un espacio virtual que representa mi amor, un abrazo virtual. \n\n Mi corazón pompeyo, yo estoy aquí, sosteniendo tu mano a la distancia, orgulloso de cada paso pequeño que das y profundamente agradecido por caminar este sexto diciembre a tu lado.\n\nTómate el tiempo para florecer a tu propio ritmo, como un árbol de manzanas.\n\n\nCon todo mi amor, Pablo."
  },
  {
    dia: 4,
    tipo: "foto",
    titulo: "TE AMO",
    imagen: "assets/fotos/navizenea.jpg",
    texto: "Mi vida,\n\nA veces en el día a día olvido decirte lo mucho que admiro tu forma de ser, tu talento y la luz que le pones a todo lo que haces. Pero eso no quiere decir que no muera de amor por ti, este regalo de 31 días es solo una pequeña muestra de ello."
  },
 {
    dia: 5,
    tipo: "nota",
    titulo: "💌Vale por.....un antojo💌",
    texto: "Vale para cumplirte un antojo.\n Puedes pedirlo al estar juntos o solo mandarme mensaje para que lo pidamos y cumplirlo.",
  },

    {
    dia: 6,
    tipo: "foto",
    titulo: "La canción que me transporta a ti 🎶",
    imagen: "assets/fotos/pov2.JPEG",
    pieFoto: "Amo mirarte",
    texto: "Amo esa cancion, porque asi suenan tus besos y hermosa cara.",
    spotifyEmbed: "https://open.spotify.com/embed/track/1F2JdXzAJRfCYNhIelTuVU?utm_source=generator&si=e23f6ca85dbe4e32"
  },

  {
    dia: 7,
    tipo: "trivia",
    titulo: "¿Qué tanto te acuerdas de nosotros? 🧠❤️",
    texto: "Responde bien estas 3 preguntas para desbloquear tu sorpresa de hoy:",
    preguntas: [
      {
        pregunta: "1. ¿Dónde fue nuestro primer beso?",
        opciones: ["En Hooters", "En casa de Ximena", "En el parque"],
        correcta: 1 // <-- 0 = primera, 1 = segunda, 2 = tercera
      },
      {
        pregunta: "2. ¿Qué pedimos la primera vez que salimos a comer?",
        opciones: ["Hamburguesas", "Tacos", "Pizza"],
        correcta: 0
      },
      {
        pregunta: "3. ¿En que año nos tatuamos la estrella de Jojo's?",
        opciones: ["2022", "2024", "2023"],
        correcta: 2
      }
    ],
    recompensaTitulo: "Siii amouuuurrr, le atinaste a todas! 🥰",
    recompensaTexto: "Te ganaste 2 productos a elegir de Shein, TEMU, TikTokShop, etc\n(no she pashe)",
    recompensaImagen: "assets/fotos/tatuaje.jpg", // <-- Opcional: bórralo si solo quieres texto
    recompensaPie: "Por muchos recuerdos más juntos"
  },

  {
    dia: 8,
    tipo: "carta",
    titulo: "Poema: Donde la luz se vuelve ámbar.",

    texto: "Hay una hora exacta en que la luz se vuelve ámbar,\ny todo el ruido del mundo decide guardar silencio;\nasí llegaste tú a mi vida, sin pedir permiso,\na convertir mis días comunes en mi mejor lienzo.\n\nEres arte vivo en cada trazo de tus manos,\nen la forma en que miras, en tu risa que desarma;\nno hay belleza en este mundo que compita con tu rostro,\nni refugio más seguro que el abrigo de tu alma.\n\nTe amo con la calma de quien ya encontró su puerto,\npero te deseo con la prisa de quien nunca tiene suficiente;\neres la paz que me acomoda el pecho cuando todo pesa,\ny el fuego que me enciende cada vez que estás presente.\n\nNo necesito más razones para despertar mañana,\nsi tu nombre es el principio y el destino de mis días;\nte adoro sin medida, sin reservas ni fronteras,\nporque contigo hasta la distancia aprende a ser cercanía\n\n-Pablo."
  },

   {
    dia: 9,
    tipo: "foto",
    titulo: "Nuestra primera navidad juntos🎄",
    imagen: "assets/fotos/primernavidad.jpg",
    pieFoto: "Eramos muy pequeños u.u",
    texto: "Ese día fue muy especial para mí, así como todos los actos de amor que me has dado.\nRecuerdo que iba sonando esa canción en camino a casa de tita. ¿Tú que recuerdas de ese día?\n\n (Tambien vimos una sombra cruzar la carretera😱).",
    spotifyEmbed: "https://open.spotify.com/embed/track/2M7EflZCPCqqRLB9hy5MDy?utm_source=generator&si=ffebf469ce854fbc"
  },

  {
    dia: 10,
    tipo: "nota",
    titulo: "💌Vale por.....un masaje sin limite de tiempo💌",
    texto: "Vale para pedir un masajito riquito (puede o no incluir final feliz).",
  },

  {
    dia: 11,
    tipo: "rasca",
    titulo: "¡Rasca y gana tu sorpresa! 🪙✨",
    texto: "Pasa tu dedo sobre el cuadro dorado para descubrir lo que te ganaste hoy:",
    premioTitulo: "🎟️ GANASTE !!",
    premioTexto: "🚨 ¡Pase VIP contra mi resistencia a quitarme los granitos (2 usos).",
    premioImagen: "assets/fotos/anim.jpg"
  },

   {
    dia: 12,
    tipo: "foto",
    titulo: "Recordatorio obligado de hoy ✨",
    imagen: "assets/fotos/ambar2.jpg",
    texto: "Solo pasaba por aquí a recordarte que eres la mujer más guapa que he visto en mi vida. De verdad no sé qué hice bien para tener a alguien tan preciosa como tú llamándome suyo, y no pienso soltarte nunca."
  },

   {
    dia: 13,
    tipo: "nota",
    titulo: "Te la dedico❤️",
    texto: "\"Eres el sol que volvió a salir en mi vida,\nla reencarnación de los sueños de mi infancia.\nNo sueltes nunca la mano que estás sosteniendo,\nporque contigo no quiero despertar jamás de este sueño.\"\n\n\"Aunque el suelo se abra frente a mí,\ny alguien sacuda este mundo entero,\nno sueltes la mano que estás sosteniendo,\npor favor, nunca despiertes de este sueño.\"",
    spotifyEmbed: "https://open.spotify.com/embed/track/5YMXGBD6vcYP7IolemyLtK?utm_source=generator&si=2f6deda6d6344584"
  },

  {
    dia: 14,
    tipo: "mapa",
    titulo: "Nuestros lugares en el mundo 🗺️❤️",
    texto: "Cada uno de estos puntos guarda un pedacito de nuestra historia:",
    lugares: [
      {
        nombre: "Acapulco",
        fecha: "Septiembre 2023",
        imagen: "assets/fotos/acapulco2.jpg", // <-- Mini foto del lugar
        recuerdo: "El mar, el calor y nuestro primer viaje escapándonos de todo.",
        mapsUrl: "https://maps.google.com/?q=Acapulco"
      },
      {
        nombre: "Villa del carbón",
        fecha: "Diciembre 2023",
        imagen: "assets/fotos/villa.jpg",
        recuerdo: "Frío, amor y unas noches riquitas a tu lado.",
        mapsUrl: "https://maps.app.goo.gl/9bBGdhwvu88tZhna9"
      },
      {
        nombre: "Sierra Gorda",
        fecha: "Noviembre 2025",
        imagen : "assets/fotos/sierra.JPG",
        recuerdo: "El frío de la montaña, los paisajes verdes y estar abrazados en medio de la nada.",
        mapsUrl: "https://maps.google.com/?q=Sierra+Gorda+Queretaro"
      },
      {
        nombre: "Cancún, Cozumel y Xel-Há",
        fecha: "Abril 2026",
        imagen: "assets/fotos/muelle1.jpg",
        recuerdo: "Nadar en cenotes y recorrer la playa contigo es de mis recuerdos favoritos de la vida.",
        mapsUrl: "https://maps.google.com/?q=Xel-Ha"
      },
      {
        nombre: "Nuestro siguiente destino juntos",
        fecha: "Próximamente ✨",
        recuerdo: "Todavía nos faltan muchísimos lugares por tachar del mapa."
      }
    ]
  },

    {
    dia: 15,
    tipo: "trivia",
    titulo: "¿Qué tanto te acuerdas de nosotros Pt.2? 🧠❤️",
    texto: "Responde bien estas 3 preguntas para desbloquear tu sorpresa de hoy:",
    preguntas: [
      {
  pregunta: "Si tenemos hambre y no sabemos qué pedir, ¿qué siempre salva el día?",
  opciones: ["Unos buenos tacos", "Pizza o alitas", "Lo que tú digas porque tú mandas"],
  correcta: 2
 },
      {
        pregunta: "2. ¿Cuál es la raíz cuadrada de 49 ?",
        opciones: ["7", "Mono", "Chango", "Burro"],
        correcta: 3
      },
     {
  pregunta: "3. ¿Qué es lo que más me gusta de ti?",
  opciones: ["Tu sonrisa y tus ojos", "Tu arte y cómo eres conmigo", "TODO: tu cara, tu cuerpo, como eres conmigo, tu arte,tu olor y hasta la punta de tu pie. "],
  correcta: 2
}
    ],
    recompensaTitulo: "Siii amouuuurrr, le atinaste a todas! 🥰",
    recompensaTexto: "Te ganaste otros 2 productos a elegir de Shein, TEMU, TikTokShop, etc\n(no she pashe x2)",
    recompensaImagen: "assets/fotos/fiesta1.jpg", // <-- Opcional: bórralo si solo quieres texto
    recompensaPie: "Por muchos recuerdos más juntos"
  },

   {
    dia: 16,
    tipo: "foto",
    titulo: "HAIKU 🎐 ",
    imagen: "assets/fotos/haiku.jpg",
    texto: "Hice este Haiku para mi clase de Desarrollo Humano. \n\nUn haiku es un poema tradicional japonés de solo 3 versos sin rima y 17 sílabas en total (estructuradas en 5 - 7 - 5) que busca capturar la esencia de un instante o una belleza pura en pocas palabras:\n\n• Tra-zo de vien-to (5)\n• el ar-te de tu cuer-po (7)\n• gra-cia que vi-ve (5)\n\nLo hice pensando en tu arte y en lo espectacular que eres. ❤️."
  },

    {
    dia: 17,
    tipo: "foto",
    titulo: "Eres mi mayor logro y adoración❤️",
    imagen: "assets/fotos/ia2.png",
    posicion: "center 80%",
    pieFoto: "memento vivere",
    texto: "Si tuviera que volver a empezar mi vida desde cero, te volvería a buscar y te volvería a elegir sin dudarlo ni un segundo.",
    spotifyEmbed: "https://open.spotify.com/embed/track/7zoVtzzASRtacCvgQKLFaS?utm_source=generator&si=c58e3b69ae404941"
  },

    {
    dia: 18,
    tipo: "nota",
    titulo: "💌Vale por...darte la razon💌",
    texto: "Vale para mostrarmelo en la cara y ganar automáticamente un argumento namas pa darme en mi orgullo (1 uso)",
  },

    {
    dia: 19,
    tipo: "rasca",
    titulo: "¡Rasca y gana tu sorpresa! 🪙✨",
    texto: "Pasa tu dedo sobre el cuadro dorado para descubrir lo que te ganaste hoy:",
    premioTitulo: "🎟️ GANASTE !!",
    premioTexto: "🚨 ¡Pase para noche de cine, yo invito (1 uso) .",
    premioImagen: "assets/fotos/caricatura1.jpg"
  },

  {
    dia: 20,
    tipo: "carta",
    titulo: "20 de diciembre 🤍",
    texto: "Hola, mi amor. Ya llegamos al 20 de diciembre y, después de todo lo que ha pasado, de verdad espero que hoy te sientas mejor y que estos últimos días hayan sido un poquito más ligeros para ti.\n\nOye, cuéntame qué te ha parecido este calendario hasta ahora, lo fui armando con mucho cariño pensando en sacarte una sonrisa cada día.\n\nTe extraño mucho y te amo demasiado. Aguanta un poquito más, que vas a ver que todo solo se va a poner mejor. Aquí estoy contigo para todo\n\n -Pablo."
  },

  {
    dia: 21,
    tipo: "carta",
    titulo: "Te prometo 🤍",
    texto: "Si te apagas, te prometo amarte con más fuerza.\n\nPrometo devolverte la luz que te caracteriza, regar tu jardín con el amor que me brindaste cuando estaba marchito. Te prometo cuidarte cuando enfermes o te seintas agobiada y hacer lo que haga falta para que vuelvas a florecer.\n\nPorque, mi amor, si hay algo que pido es que, si alguna vez llega ser necesario, me permita ser aquello que te haga falta, como tu lo haces conmigo\n\n -Pablo"
  },

      {
    dia: 22,
    tipo: "foto",
    titulo: "Mandarinita❤️",
    imagen: "assets/fotos/nalgui.JPG",
    posicion: "center 80%",
    pieFoto: "profundamente enamorado de ti",
    texto: "Me sigue dando la misma emoción verte hoy que la primera vez que me gustaste; no me canso nunca de ti.",
    spotifyEmbed: "https://open.spotify.com/embed/track/4JNdwEfqwFRiAeEISC8RU8?utm_source=generator&si=83a1018c7d2c4bee"
  },

      {
    dia: 23,
    tipo: "trivia",
    titulo: "¿Qué tanto te acuerdas de nosotros Pt.3? 🧠❤️",
    texto: "Responde bien estas 3 preguntas para desbloquear tu sorpresa de hoy:",
    preguntas: [
      {
  pregunta: "¿Cuál es nuestra posicion favorita?",
  opciones: ["Ambar arriba", "Pablo arriba", "Perrito"],
  correcta: 0
 },
      {
        pregunta: "2. ¿Quién es más pedorris?",
        opciones: ["Tú (AMBAR)", "Yo (PABLO)", "Jair Batalla QEPD"],
        correcta: 0
      },
     {
  pregunta: "3. ¿Qué decía cuando me convertía en el Wason?",
  opciones: ["Mi pan siu siu siu ", "Uhhhh-ahhh", "askdfhlkasja "],
  correcta: 1
}
    ],
    recompensaTitulo: "Siii amouuuurrr, le atinaste a todas! 🥰",
    recompensaTexto: "Ganasteee....papitat, juguitot, y dulcecitot de la tienda uwu",
    recompensaImagen: "assets/fotos/foto_god1.jpg", // <-- Opcional: bórralo si solo quieres texto
    recompensaPie: "No sabíamos todo el amor que teniamos por darnos"
  },




  // Agrega aquí los días del 4 al 23 y del 25 al 30 con el mismo formato
  {
    dia: 24,
    tipo: "regalo",
    especial: "🎄 Nochebuena",
    titulo: "¡Feliz Navidad, mi amor!",
    pista: "Busca el paquete con el moño dorado que dejé para ti. ¡Ábrelo ahora!",
    texto: "Gracias por ser el mejor regalo de mi vida. Espero que este detalle te saque una sonrisa enorme hoy."
  },

        {
    dia: 25,
    tipo: "nota",
    titulo: "💌Vale por....esclavitud💌",
    texto: "Vale para ser tu esclavo 1 día, desde que despertemos hasta antes de dormir (1 uso)",
  },

    {
    dia: 26,
    tipo: "foto",
    titulo: "Tú❤️",
    imagen: "assets/fotos/ia1.jpg",
    pieFoto: "tranquilidad y deseo",
    texto: "Hay algo en pensarte que me calma por completo, como bajar el ritmo después de un día pesado. Y a la vez es inevitable que me den ganas de besarte, de tomarte de la cintura y de pasar un rato largo contigo sin que nadie nos moleste.",
    spotifyEmbed: "https://open.spotify.com/embed/track/5Ejw3lC6Srj8VK4fHgTZAi?utm_source=generator&si=d96cabea8e7449e9"
  },

        {
    dia: 27,
    tipo: "trivia",
    titulo: "¿Qué tanto te acuerdas de nosotros última pt.? 🧠❤️",
    texto: "Responde bien estas 3 preguntas para desbloquear tu sorpresa de hoy:",
    preguntas: [
{
  pregunta: "¿Quién es más probable que termine adoptando 3 perros o gatos cuando vivamos juntos?",
  opciones: ["Ambar", "Pablo", "Nadie, no queremos perros, queremos dormir"],
  correcta: 2
},     
{
  pregunta: "¿Quién es más probable que diga 'no tengo hambre' y luego se coma lo del otro?",
  opciones: ["Obvio tu amorxito", "Yo Pablo, un super god", "Losh dosh"],
  correcta: 2
},
     {
  pregunta: "3. ¿Qiuén ama más al otro?",
  opciones: ["Pablo (aceptalo, lo100to) ", "Ambar", "Por igual"],
  correcta: 0
}
    ],
    recompensaTitulo: "Siii amouuuurrr, le atinaste a todas! 🥰",
    recompensaTexto: "Ganaste unos besitos riquitos riquitos y un sexito riquito. \n Weni también ganaste 1 producto más para tu carrito de Shein.\n Reclama tu carrito de productos (5) con 2 semanas de anticipación por favorcito.",
    recompensaImagen: "assets/fotos/restaurante1.jpg", // <-- Opcional: bórralo si solo quieres texto
    recompensaPie: "gracias por tantos años de amor"
  },


      {
    dia: 28,
    tipo: "rasca",
    titulo: "¡Rasca y gana tu sorpresa! 🪙✨",
    texto: "Pasa tu dedo sobre el cuadro dorado para descubrir lo que te ganaste hoy:",
    premioTitulo: "🎟️ GANASTE !!",
    premioTexto: "🚨 ¡Pase para cita de arte y bebiditat en lugar lindo (1 uso) .",
    premioImagen: "assets/fotos/puerto.JPG"
  },

    {
    dia: 29,
    tipo: "foto",
    titulo: "Contigo❤️",
    imagen: "assets/fotos/anonuevo3.jpg",
    pieFoto: "te amo",
    texto: "La mayor felicidad de mi vida la conocí el día que te uniste a mí, estoy seguro que sin ti experimentaría el miedo de nuevo, por eso, te elijo para toda mi vida. \n\nElijo ser extremadamente feliz.",
    spotifyEmbed: "https://open.spotify.com/embed/track/3XrPM65ihtm4ZkZNGt30Ff?utm_source=generator&si=ed4d0ca1eb6842e7"
  },


  {
    dia: 30,
    tipo: "nota",
    titulo: "Nuestros planes para 2027 🥂✨",
    texto: "Se acaba el año, pero lo mejor apenas viene. Mis 3 deseos para nosotros este 2027:\n\n• Vernos mucho más seguido y acortar esta distancia.\n• Hacer 1 viaje a un destino nacional que nos emocione.\n• Terminar el 2027, mejor mentalmente y emocionalmente.\n\nDale play a esta canción mientras lo lees ❤️",
    spotifyEmbed: "https://open.spotify.com/embed/track/5ocSQW5sIUIOFojwXEz9Ki?utm_source=generator&si=db47218581374e3b" // <-- Pega aquí el embed de NewJeans o BTS
  },
  {
    dia: 31,
    tipo: "regalo",
    especial: "✨ Año Nuevo",
    titulo: "Por un año más juntos",
    pista: "Tienes un último paquete esperando para cerrar el año. ¡Ve por él!",
    texto: "Terminamos otro año de la mano y no puedo esperar por todo lo que vamos a vivir el próximo. Te amo muchísimo."
  }
];