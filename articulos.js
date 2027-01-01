// Archivo generado para Jogopines (textos 3D finales + material PLA).
const AJUSTES = {
  "negocio": "Jogopines",
  "logo": "Fotos/Jogopines_Original.png",
  "lineas": [
    "Pines, llaveros, figuras y más!!",
    "¿Quieres algo para ti? Pídelo con nosotros!!",
    "Pedidos a través de Temu 🟧"
  ],
  "instagram": "https://www.instagram.com/jogopines/",
  "whatsapp": "50760272744",
  "moneda": "$",
  "mostrarMedidas": true,
  "hojaUrl": "https://script.google.com/macros/s/AKfycbwQMJy4mirump4jOMY_vNPatQHKLPepsDNpSBemynQZvNNpVRDfnKFqA0-MqA1WasWaRA/exec",
  "carrito": true,
  "efectoPack": "elegidos",
  "github": {
    "usuario": "Jogopines",
    "repo": "jogopines.github.io",
    "rama": "main",
    "carpeta": ""
  },
  "yappy": {
    "activo": true,
    "numero": "6605-7804",
    "nombre": "Isaid Serrano",
    "qr": "Fotos/02_Pago_con_Yappy.png",
    "texto": "Escanea el QR o escribe el número. Luego, mándanos un \"Ya pagué\" y envíanos tu comprobante por WhatsApp."
  },
  "encargo": {
    "activo": true,
    "cargo": 1,
    "modo": "pieza",
    "maximo": 5,
    "tiempo": "20 días",
    "texto": "Este pin está agotado por ahora, pero lo podemos conseguir para ti con un pedido especial."
  },
  "broche": {
    "activo": true,
    "precio": 0.25,
    "cantidad": 55,
    "texto": "Broche trasero de mayor seguridad para evitar robos o pérdidas."
  },
  "colores": {
    "fondo": "#FBF6EE",
    "cabecera": "#FBE9D0",
    "acento": "#8A3B4E",
    "p1": "#FFD9E2",
    "p2": "#D5F0E3",
    "p3": "#FFE9C7",
    "p4": "#D4E6FA",
    "p5": "#E6DCF7"
  },
  "descuentos": {
    "activo": true,
    "mostrarBarra": true,
    "minimo1": 8,
    "desc1": 0.5,
    "minimo2": 10,
    "desc6": 1,
    "redondear25": true
  },
  "analitica": {
    "activo": true,
    "goatcounter": "jogopines"
  }
};

const CATEGORIAS = [
  {
    "nombre": "Packs",
    "emoji": "🎁"
  },
  {
    "nombre": "Música",
    "emoji": "🎵"
  },
  {
    "nombre": "Anime",
    "emoji": "🌸"
  },
  {
    "nombre": "Juegos",
    "emoji": "🎮"
  },
  {
    "nombre": "Series",
    "emoji": "📺"
  },
  {
    "nombre": "Películas",
    "emoji": "🎬"
  },
  {
    "nombre": "Otros",
    "emoji": "✨"
  },
  {
    "nombre": "Ropa",
    "emoji": "👕"
  },
  {
    "nombre": "3D",
    "emoji": "🧊"
  }
];

const ARTICULOS = [
  {
    "nombre": "Omen Chibi 👾",
    "categoria": "3D",
    "precio": 0,
    "cantidad": 1,
    "broche": false,
    "medidas": "13 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/3D/3d-omen-chibi.jpg",
    "descripcion": "«¡Cuidado con las sombras!» Ya viene listo para cegar a tu equipo. 💨",
    "alias": "omen, valorant, valo, humo, smoke, chibi, figura 3d, morado",
    "material": "PLA",
    "nuevo": true
  },
  {
    "nombre": "Batman tejido 🦇",
    "categoria": "3D",
    "precio": 0,
    "cantidad": 1,
    "broche": false,
    "medidas": "11 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/3D/3d-batman-tejido.jpg",
    "descripcion": "«Soy la venganza, soy la noche»… y salgo bien abrigado en Gótica. 🧣",
    "alias": "batman, dc, tejido, crochet, bufanda, chibi, negro, figura 3d",
    "material": "PLA",
    "nuevo": true
  },
  {
    "nombre": "Thor Stormbreaker ⚡",
    "categoria": "3D",
    "precio": 0,
    "cantidad": 1,
    "broche": false,
    "medidas": "15 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/3D/3d-thor-stormbreaker.jpg",
    "descripcion": "«Tráiganme a Thanos.» Versión mini, esta vez apunta a la cabeza. 🪓",
    "alias": "thor, marvel, avengers, vengadores, stormbreaker, hacha, funko, figura 3d",
    "material": "PLA",
    "nuevo": true
  },
  {
    "nombre": "Muñequitos Clot 🧡",
    "categoria": "3D",
    "precio": 0,
    "cantidad": 1,
    "broche": false,
    "medidas": "7 × 4.3 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/3D/3d-munequitos-clot-duo.jpg",
    "descripcion": "Te acompañan en el escritorio sin quejarse de tus pestañas abiertas. 💻",
    "alias": "clot, claude, naranja, muñequitos, duo, escritorio, mini figura",
    "material": "PLA",
    "nuevo": true
  },
  {
    "nombre": "Soporte para celular Baymax 🤖",
    "categoria": "3D",
    "precio": 0,
    "cantidad": 1,
    "broche": false,
    "medidas": "8.56 cm (ancho)",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/3D/3d-soporte-celular-baymax.jpg",
    "descripcion": "«Soy Baymax, tu soporte personal.» Tu cuello al fin lo agradece. 📱",
    "alias": "baymax, big hero, grandes heroes, soporte, celular, telefono, blanco",
    "material": "PLA",
    "nuevo": true
  },
  {
    "nombre": "Hada Navi 🧚",
    "categoria": "3D",
    "precio": 0,
    "cantidad": 1,
    "broche": false,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/3D/3d-hada-navi-trifuerza.jpg",
    "descripcion": "«¡Hey! ¡Listen!»… tranquila, esta versión sí guarda silencio. 🤫",
    "alias": "llama, sombra, mascara, anime, llavero, blanco, rojo, negro",
    "material": "PLA",
    "nuevo": true
  },
  {
    "nombre": "Llavero Llama Sombra 🔥",
    "categoria": "3D",
    "precio": 0,
    "cantidad": 1,
    "broche": false,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/3D/3d-llavero-llama-sombra.jpg",
    "descripcion": "Sube de nivel tus llaves y sácalas del modo NPC de una vez. 🔑",
    "alias": "llama, sombra, mascara, anime, llavero, blanco, rojo, negro",
    "material": "PLA",
    "nuevo": true
  },
  {
    "nombre": "Sombrero Seleccionador 🧙‍♂️",
    "categoria": "3D",
    "precio": 0,
    "cantidad": 1,
    "broche": false,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/3D/3d-lampara-sombrero-seleccionador.jpg",
    "descripcion": "«Hmm, difícil… muy difícil.» Solo no nos culpes si sale Slytherin. 🏰",
    "alias": "sombrero, seleccionador, harry potter, hogwarts, lampara, luz, magia",
    "material": "PLA",
    "nuevo": true
  },
  {
    "nombre": "Shadow Caballero ⚔️",
    "categoria": "3D",
    "precio": 0,
    "cantidad": 1,
    "broche": false,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/3D/3d-shadow-caballero.jpg",
    "descripcion": "«Yo soy la forma de vida definitiva»… ahora en modo medieval. 🛡️",
    "alias": "shadow, sonic, caballero, lancelot, armadura, espada, figura",
    "material": "PLA",
    "nuevo": true
  },
  {
    "nombre": "Llavero Toyota 🚗",
    "categoria": "3D",
    "precio": 0,
    "cantidad": 1,
    "broche": false,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/3D/3d-llavero-toyota-rojo.jpg",
    "descripcion": "«Calidad Toyota»: aguanta 300,000 km de llaves sin check engine. 🔧",
    "alias": "toyota, carro, auto, jdm, llavero, rojo, negro",
    "material": "PLA",
    "nuevo": true
  },
  {
    "nombre": "Daga del Caos 🗡️",
    "categoria": "3D",
    "precio": 0,
    "cantidad": 1,
    "broche": false,
    "medidas": "58 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/3D/3d-daga-fantasia-roja.jpg",
    "descripcion": "+100 de aura para tu repisa y 0 de daño real al recogerla. ✨",
    "alias": "daga, espada, cuchillo, fantasia, roja, dorada, coleccion",
    "material": "PLA",
    "nuevo": true
  },
  {
    "nombre": "Rosa Encantada 🌹",
    "categoria": "3D",
    "precio": 0,
    "cantidad": 1,
    "broche": false,
    "medidas": "12 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/3D/3d-lampara-rosa-encantada.jpg",
    "descripcion": "Brilla siempre y nunca te pone a correr contra el último pétalo. ⏳",
    "alias": "rosa, bella y bestia, lampara, flor, luz, regalo, decoracion",
    "material": "PLA",
    "nuevo": true
  },
  {
    "nombre": "Lámpara Avengers: Doomsday ⚡",
    "categoria": "3D",
    "precio": 0,
    "cantidad": 1,
    "broche": false,
    "medidas": "15 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/3D/3d-lampara-avengers-verde.jpg",
    "descripcion": "Verde al estilo Doomsday para iluminar tu setup… si Doom lo permite. 💚",
    "alias": "avengers, vengadores, marvel, lampara, luz, verde, logo",
    "material": "PLA",
    "nuevo": true
  },
  {
    "nombre": "Soporte para mando Reshiram 🐉",
    "categoria": "3D",
    "precio": 0,
    "cantidad": 1,
    "broche": false,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/3D/3d-soporte-control-reshiram.jpg",
    "descripcion": "Un legendario de Unova listo para cuidarte el mando de juego. 🎮",
    "alias": "reshiram, pokemon, dragon, soporte, control, xbox, ps5, mando",
    "material": "PLA",
    "nuevo": true
  },
  {
    "nombre": "Pato Lucas Kratos 🦆",
    "categoria": "3D",
    "precio": 0,
    "cantidad": 1,
    "broche": false,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/3D/3d-pato-lucas-kratos.jpg",
    "descripcion": "«¡Eres despreciable, Zeus!» Cambió el estanque por el Olimpo. 🪓",
    "material": "PLA",
    "nuevo": true
  },
  {
    "nombre": "Collares Kindred 🐺",
    "categoria": "3D",
    "precio": 0,
    "cantidad": 1,
    "broche": false,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/3D/3d-collares-kindred-duo.jpg",
    "descripcion": "«Nunca uno sin el otro.» Perfectos para compartir con tu dúo. 🤝",
    "alias": "Kindred",
    "material": "PLA",
    "nuevo": true
  },
  {
    "nombre": "Baki Hanma – Espalda del Demonio 👹",
    "categoria": "Ropa",
    "precio": 15,
    "cantidad": 1,
    "broche": false,
    "medidas": "XL",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 12-26/10_Baki_Hanma_Espalda_HD.jpg",
    "descripcion": "Cuando despierta el demonio, mejor ni opinar. 🔥",
    "alias": "Baki, Baki Hanma, Hanma, Yujiro, Espalda del Demonio, Demon Back, anime, suéter",
    "nuevo": true,
    "fotos": [
      "Fotos/Pedido 12-26/10_Baki_Hanma_Espalda_HD.jpg",
      "Fotos/Pedido 12-26/09_Baki_Hanma_Frente_HD.jpg"
    ]
  },
  {
    "nombre": "Narsil y el Anillo Único 💍",
    "categoria": "Ropa",
    "precio": 15,
    "cantidad": 1,
    "broche": false,
    "medidas": "XL",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 12-26/08_Narsil_Espalda_HD.jpg",
    "descripcion": "Un anillo para gobernarlos… y una espada rota de paso. ⚔️",
    "alias": "Narsil, Señor de los Anillos, LOTR, Isildur, Sauron, suéter",
    "nuevo": true,
    "fotos": [
      "Fotos/Pedido 12-26/08_Narsil_Espalda_HD.jpg",
      "Fotos/Pedido 12-26/08b_Narsil_Frente_HD.jpg"
    ]
  },
  {
    "nombre": "Forgive Them, Father... ✝️",
    "categoria": "Ropa",
    "precio": 15,
    "cantidad": 1,
    "broche": false,
    "medidas": "XL",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 12-26/06_Forgive_Them_Father_Espalda_HD.jpg",
    "descripcion": "Porque a veces ni uno mismo sabe qué está haciendo. 🕊️",
    "alias": "Forgive Them Father, corona de espinas, versículos, fe, cruz, suéter",
    "nuevo": true,
    "fotos": [
      "Fotos/Pedido 12-26/06_Forgive_Them_Father_Espalda_HD.jpg",
      "Fotos/Pedido 12-26/07_Forgive_Them_Father_Frente_HD.jpg"
    ]
  },
  {
    "nombre": "Escanor – León del Orgullo 🦁",
    "categoria": "Ropa",
    "precio": 15,
    "cantidad": 0,
    "broche": false,
    "medidas": "XL",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 12-26/05_Escanor_Espalda_HD.jpg",
    "descripcion": "¿Quién lo decidió? Al mediodía nadie está por encima ☀️",
    "alias": "Escanor, Nanatsu no Taizai, Seven Deadly Sins, The One, orgullo, suéter",
    "nuevo": true,
    "fotos": [
      "Fotos/Pedido 12-26/05_Escanor_Espalda_HD.jpg",
      "Fotos/Pedido 12-26/04_Escanor_Frente_HD.jpg"
    ]
  },
  {
    "nombre": "Mordecai and the Rigbys 🐦",
    "categoria": "Ropa",
    "precio": 15,
    "cantidad": 0,
    "broche": false,
    "medidas": "XL",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 12-26/01_Mordecai_Frente_HD.jpg",
    "descripcion": "Todo por impresionar a Margarita con un cassette del futuro 🎸",
    "alias": "Mordo, Rigby, Un Show Más, Regular Show, banda, suéter",
    "nuevo": true
  },
  {
    "nombre": "Flareon – Pokémon 🔥",
    "categoria": "Anime",
    "precio": 2,
    "cantidad": 3,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/Scd0b328249bc4729b432883e36c02263g.avif",
    "descripcion": "Las evoluciones de Eevee que sí te resuelven la colección. ❤️",
    "alias": "eeveelutions, evoluciones de eevee, jolteon, eevee, flareon fuego, sylveon, umbreon, leafeon, vaporeon, espeon, glaceon",
    "piezas": [
      {
        "nombre": "Jolteon ⚡",
        "medidas": "3.6 × 2.7",
        "imagen": "Fotos/Pedido 11-26/Jolteon_Pin.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Eevee🌸",
        "medidas": "3.6 × 2.7",
        "imagen": "Fotos/Pedido 11-26/Flareon_Floral_Pin.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Flareon Fuego 🔥",
        "medidas": "3.6 × 2.7",
        "imagen": "Fotos/Pedido 11-26/Flareon_Fuego_Pin.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Sylveon 🎀",
        "medidas": "3.6 × 2.7",
        "imagen": "Fotos/Pedido 11-26/Sylveon_Pin.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Umbreon 🌙",
        "medidas": "3.6 × 2.7",
        "imagen": "Fotos/Pedido 11-26/Umbreon_Pin.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Leafeon 🍃",
        "medidas": "3.6 × 2.7",
        "imagen": "",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Vaporeon 💧",
        "medidas": "3.6 × 2.7",
        "imagen": "",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Espeon 🔮",
        "medidas": "3.6 × 2.7",
        "imagen": "",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Glaceon ❄️",
        "medidas": "3.6 × 2.7",
        "imagen": "",
        "cantidad": 0,
        "precio": 2
      }
    ],
    "precioPack": 15
  },
  {
    "nombre": "GOLB",
    "categoria": "Series",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "1.78 × 2.79 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/golb.avif",
    "descripcion": "El caos tiene nombre, y es GOLB.",
    "alias": "golb, entidad del caos, caos primordial, golb hora de aventura"
  },
  {
    "nombre": "Usa el cerebro 🧠🙃",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 1,
    "broche": true,
    "medidas": "3.2 × 2.8 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/plz.avif",
    "descripcion": "No está de adorno.",
    "alias": "no esta de adorno, piensa un poquito, usa el cerebro"
  },
  {
    "nombre": "Baby Groot 🌱🤎",
    "categoria": "Películas",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "1.78 × 3.05 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/7be0af7b-d85e-4800-9590-3d41bebe1057.avif",
    "descripcion": "Yo soy Groot.",
    "alias": "baby groot, groot bebe, guardianes de la galaxia, plantita groot"
  },
  {
    "nombre": "Memento Mori 💀🖤",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.2 × 1.2 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/Memento_Mori_Jogopines_Sin_Marcas.avif",
    "descripcion": "Recuerda que algún día morirás.",
    "alias": "vanitas, recuerda que moriras, frase latina sobre la muerte, filosofia memento mori"
  },
  {
    "nombre": "You Might Be Drunk 🥴🍻",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 1,
    "broche": true,
    "medidas": "3.1 × 2.1 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/You_Might_Be_Drunk_Jogopines.avif",
    "descripcion": "No estoy borracho, estoy perfectamente bien...",
    "alias": "no estoy borracho, perfectamente bien, you might be drunk, drunk but fine"
  },
  {
    "nombre": "WALL·E y EVA 🤖💛",
    "categoria": "Películas",
    "precio": 3,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/walle.jpg",
    "descripcion": "Eeevaaa... ¡WALL·E!",
    "alias": "walle por separado, eva individual, robot recolector, walle planta, eeevaaa",
    "piezas": [
      {
        "nombre": "WALL·E 🌱",
        "medidas": "2.55 × 3.65 cm",
        "imagen": "Fotos/Pedido 11-26/WALLE_Separado_Jogopines.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "EVA 🤍",
        "medidas": "2.4 × 3.7 cm",
        "imagen": "Fotos/Pedido 11-26/EVA_Separado_Jogopines.avif",
        "cantidad": 0,
        "precio": 2
      }
    ],
    "precioPack": 3
  },
  {
    "nombre": "Un Verano Sin Ti ❤️🌴",
    "categoria": "Música",
    "precio": 2.5,
    "cantidad": 1,
    "broche": true,
    "medidas": "3.3 × 3.05 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/veranito.avif",
    "descripcion": "El corazoncito de Bad Bunny sigue en la neverita. 🧊",
    "alias": "bad bunny, uvst, neverita, corazon un verano sin ti, album un verano sin ti"
  },
  {
    "nombre": "ChatGPT es mi terapeuta 💻🧠",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 1,
    "broche": true,
    "medidas": "2.9 × 3.2 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/9e4f4a2b275849f0b48a43e3ac863c0c-goods.avif",
    "descripcion": "Otra sesión de desahogo con ChatGPT.",
    "alias": "chatgpt terapia, ia terapeuta, desahogo digital, terapia con inteligencia artificial"
  },
  {
    "nombre": "Las Chicas Superpoderosas surfeando 🏄‍♀️🌊",
    "categoria": "Series",
    "precio": 2.5,
    "cantidad": 3,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/96056049-5342-4d61-beb5-e95a5dc545c6.avif",
    "descripcion": "De Saltadilla directo a las olas.",
    "alias": "bellota surf, bombon surf, burbuja surf, powerpuff surf, saltadilla en las olas",
    "piezas": [
      {
        "nombre": "Bellota 💚",
        "medidas": "4 × 2.5 cm",
        "imagen": "Fotos/Pedido 11-26/Bellota_Surf_Jogopines.avif",
        "cantidad": 1,
        "precio": 2.5
      },
      {
        "nombre": "Bombón ❤️",
        "medidas": "3.5 × 2.5 cm",
        "imagen": "Fotos/Pedido 11-26/Bombon_Surf_Jogopines.avif",
        "cantidad": 1,
        "precio": 2.5
      },
      {
        "nombre": "Burbuja 💙",
        "medidas": "3.5 × 2.5 cm",
        "imagen": "Fotos/Pedido 11-26/Burbuja_Surf_Jogopines.avif",
        "cantidad": 1,
        "precio": 2.5
      }
    ],
    "precioPack": 7
  },
  {
    "nombre": "Sombrero Seleccionador 🎩⚡",
    "categoria": "Películas",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.9 × 2.7 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/Pin de Sombrero Mágico sobre Fondo Rosa.avif",
    "descripcion": "¿Gryffindor, Slytherin, Ravenclaw o Hufflepuff?",
    "alias": "sorting hat, sombrero de hogwarts, seleccion de casas, ceremonia de seleccion"
  },
  {
    "nombre": "Dulces momentos con Cinnamoroll ☁️🩵",
    "categoria": "Series",
    "precio": 2,
    "cantidad": 2,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/0370a522b06b4cbbbfb4992cf1f290ce-goods.avif",
    "descripcion": "Un poquito de todo, pero siempre con Cinnamoroll.",
    "alias": "cinnamoroll coronita, cinnamoroll gorrito, cinnamoroll mono rosa, cinnamoroll helado, cinnamoroll dulce, sanrio cinnamon roll",
    "piezas": [
      {
        "nombre": "Cinnamoroll con coronita 👑",
        "medidas": "",
        "imagen": "Fotos/Pedido 11-26/Cinnamoroll_Coronita.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Cinnamoroll con gorrito 💤",
        "medidas": "",
        "imagen": "Fotos/Pedido 11-26/Cinnamoroll_Gorrito.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Cinnamoroll con moño rosa 🎀",
        "medidas": "",
        "imagen": "Fotos/Pedido 11-26/Cinnamoroll_Mono_Rosa.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Cinnamoroll con helado 🍦",
        "medidas": "",
        "imagen": "Fotos/Pedido 11-26/Cinnamoroll_Helado.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Cinnamoroll con dulce 🍬",
        "medidas": "",
        "imagen": "Fotos/Pedido 11-26/Cinnamoroll_Pastelito.avif",
        "cantidad": 1,
        "precio": 2
      }
    ],
    "precioPack": 8
  },
  {
    "nombre": "Gatito olvidadizo 🐈‍⬛💭",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "3 × 2.5 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/8f33d6623580484b93b2b6db7e2890db-goods.avif",
    "descripcion": "Espera... ¿qué te iba a decir?",
    "alias": "gatito distraido, que iba a decir, memoria olvidadiza, gatito desmemoriado"
  },
  {
    "nombre": "Piloto de combate ✈️🕶️",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 2,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/4972a4b1a0311fd029bc1f6c881b1bff.avif",
    "descripcion": "Casco puesto y listos para despegar.",
    "alias": "casco aviador, piloto militar, aviacion tactica, piloto de guerra, casco de piloto",
    "piezas": [
      {
        "nombre": "Casco de piloto",
        "medidas": "2.29 × 3.05 cm",
        "imagen": "Fotos/Pedido 11-26/Casco_piloto_Jogopines.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Avión de combate",
        "medidas": "2.79 × 2.29 cm",
        "imagen": "Fotos/Pedido 11-26/Avion_combate_Jogopines.avif",
        "cantidad": 1,
        "precio": 2
      }
    ],
    "precioPack": 3.5
  },
  {
    "nombre": "Boys Don't Cry – The Cure 📼🖤",
    "categoria": "Música",
    "precio": 2.5,
    "cantidad": 1,
    "broche": true,
    "medidas": "3 × 2 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/53e63ac7-b0a1-4426-b38b-ae5be45fee52.avif",
    "descripcion": "Boys don't cry... o eso dicen.",
    "alias": "the cure, boys dont cry, robert smith, post punk britanico"
  },
  {
    "nombre": "Ni idea de lo que hago 🤷‍♂️💭",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "3 × 2.8 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/1726906118060-364040f8527f453899a5cb3215502f9f-goods.avif",
    "descripcion": "Pero aquí seguimos...",
    "alias": "improvisando, sin tener idea, aqui seguimos, no se que estoy haciendo"
  },
  {
    "nombre": "Paciencia al 1% 🔋😤",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.05 × 2.29 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/e2fe1899122d446f8d9780c754c8ad25-goods.avif",
    "descripcion": "Ya casi se agota la paciencia...",
    "alias": "paciencia agotada, paciencia al uno por ciento, bateria de paciencia, ya casi se acaba la paciencia"
  },
  {
    "nombre": "Abejita de Minecraft 🐝🍯",
    "categoria": "Juegos",
    "precio": 2.25,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.79 × 2.79 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/Abejita_Minecraft_Jogopines.avif",
    "descripcion": "Bzzzz... Una abeja buscando flores por el bioma.",
    "alias": "minecraft bee, abeja minecraft, abeja pixelada, bioma de flores, miel minecraft"
  },
  {
    "nombre": "Cuphead y Mugman por los aires ☕✈️",
    "categoria": "Juegos",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/ddd0293a-53a5-49fc-a2ea-efdf21bfb68f.avif",
    "descripcion": "Otra batalla aérea y ya casi no quedan vidas.",
    "alias": "cuphead, mugman, cuphead avioneta, mugman avioneta, cuphead flight",
    "piezas": [
      {
        "nombre": "Mugman",
        "medidas": "3.81 × 3.3 cm",
        "imagen": "Fotos/Pedido 11-26/Pin de avión azul esmaltado.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Cuphead",
        "medidas": "3.81 × 3.56 cm",
        "imagen": "Fotos/Pedido 11-26/Avioneta roja con guante clásico.avif",
        "cantidad": 0,
        "precio": 2.5
      }
    ],
    "precioPack": 4.5
  },
  {
    "nombre": "Bill Cipher 👁️🎩",
    "categoria": "Series",
    "precio": 2.25,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/904def49f1eb415e84e7a5726af45deb-goods.avif",
    "descripcion": "\"Yo te veré, ¿dónde y cuándo? No sé, solo sé que pronto yo te encontraré\"",
    "alias": "bill cipher, rueda de bill cipher, gravity falls triangulo, ojo triangular",
    "piezas": [
      {
        "nombre": "Bill Cipher",
        "medidas": "2.7 × 3.2 cm",
        "imagen": "Fotos/Pedido 11-26/bill_separado.avif",
        "cantidad": 0,
        "precio": 2.25
      },
      {
        "nombre": "Rueda de Bill Cipher",
        "medidas": "3 × 3 cm",
        "imagen": "Fotos/Pedido 11-26/rueda_separado.avif",
        "cantidad": 0,
        "precio": 2.25
      }
    ],
    "precioPack": 4
  },
  {
    "nombre": "Pack de motos 🏍️",
    "categoria": "Otros",
    "precio": 2.25,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/Jogopines_Pack_Motos_Sin_Marcas.avif",
    "descripcion": "Cuatro estilos diferentes sobre dos ruedas.",
    "alias": "motocicletas deportivas, moto roja, moto clasica, moto verde, moto naked negra naranja, pack motocicletas",
    "piezas": [
      {
        "nombre": "Moto roja ❤️",
        "medidas": "3.2 × 2.5 cm",
        "imagen": "Fotos/Pedido 11-26/01_Moto_Deportiva_Roja.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Moto clásica 🤎",
        "medidas": "3.2 × 2 cm",
        "imagen": "Fotos/Pedido 11-26/02_Moto_Clasica.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Moto verde 💚",
        "medidas": "3.2 × 2.4 cm",
        "imagen": "Fotos/Pedido 11-26/03_Moto_Deportiva_Verde.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Moto negra y naranja 🧡",
        "medidas": "3.2 × 2.6 cm",
        "imagen": "Fotos/Pedido 11-26/04_Moto_Naked_Negra_Naranja.avif",
        "cantidad": 0,
        "precio": 2.5
      }
    ],
    "precioPack": 8
  },
  {
    "nombre": "Trío arácnido🕷️❤️",
    "categoria": "Series",
    "precio": 2.25,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/f6af6174-50a1-4f1c-8d9a-78f3de2bb811.avif",
    "descripcion": "Un gran poder conlleva una gran responsabilidad.",
    "alias": "spider gwen, spidey oscuro, spider man negro, vecino arácnido, trio arácnido",
    "piezas": [
      {
        "nombre": "Tu amigable vecino 🕷️❤️",
        "medidas": "2.5 × 2.5 cm",
        "imagen": "Fotos/Pedido 11-26/02_Spider_Man_Clasico.avif",
        "cantidad": 0,
        "precio": 2.25
      },
      {
        "nombre": "Spidey en modo oscuro 🕷️🖤",
        "medidas": "",
        "imagen": "Fotos/Pedido 11-26/01_Spider_Man_Negro.avif",
        "cantidad": 0,
        "precio": 2.25
      },
      {
        "nombre": "Spider-Gwen 🕸️💜",
        "medidas": "2.7 × 2.8 cm",
        "imagen": "Fotos/Pedido 11-26/03_Spider_Gwen.avif",
        "cantidad": 0,
        "precio": 2.25
      }
    ]
  },
  {
    "nombre": "CocoLoki 🐊💚",
    "categoria": "Series",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.8 × 3.3 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/e82ed018-0e76-41a0-b226-03c0c15a5e6c.avif",
    "descripcion": "Glorioso propósito, pero con escamas.",
    "alias": "cocodrilo loki, loki cocodrilo, alligator loki, variante cocodrilo"
  },
  {
    "nombre": "Ah shit, here we go again 🎮💀",
    "categoria": "Juegos",
    "precio": 2,
    "cantidad": 1,
    "broche": true,
    "medidas": "3.2 × 2.4 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/a17c5a9b6d084ac28656c96238785532-goods.avif",
    "descripcion": "Aquí vamos de nuevo…",
    "alias": "gta san andreas, cj, here we go again, gta loading"
  },
  {
    "nombre": "Wasted 🎮💀",
    "categoria": "Juegos",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.5 × 1 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/cd2451c62296490e9f5e838049018436-goods.avif",
    "descripcion": "El clásico mensaje de GTA cuando las cosas no salen como esperabas.",
    "alias": "gta wasted, pantalla wasted, grand theft auto wasted, gta game over"
  },
  {
    "nombre": "Muse 🎸",
    "categoria": "Música",
    "precio": 2.5,
    "cantidad": 1,
    "broche": true,
    "medidas": "3 × 1.2 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/4d06da7eda5c474a97b817e68684dc46-goods.avif",
    "descripcion": "Riffs espaciales para creerse en estadio yendo en bus. 🎸",
    "alias": "muse banda, matt bellamy, muse rock alternativo, riffs espaciales"
  },
  {
    "nombre": "Def Leppard🤘🎸",
    "categoria": "Música",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.1 × 3.1 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/a89f697b-289e-4e41-b407-4dda912df8cd.avif",
    "descripcion": "Rock ochentero para subir el volumen sin pedir permiso. 🤘",
    "alias": "def leppard, pour some sugar on me, rock britanico ochentero, leppard"
  },
  {
    "nombre": "N.A.S.A 🚀🌌",
    "categoria": "Otros",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.4 × 3.4 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/1c52e167-31b8-4a21-8846-49a2e15adf04.avif",
    "descripcion": "Houston, tenemos otro pin para la mochila. 🚀",
    "alias": "nasa insignia, nasa logo, emblema nasa, agencia espacial estadounidense"
  },
  {
    "nombre": "La leyenda de Hyrule 🗡️✨",
    "categoria": "Juegos",
    "precio": 3,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.1 × 5 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/d58822f7997d27601f371568c9cbdc8a.avif",
    "descripcion": "La Espada Maestra, por si vuelven a aparecer jarrones. 🗡️",
    "alias": "master sword, espada maestra, link sword, hyrule blade"
  },
  {
    "nombre": "Un corazoncito de 8 bits ❤️🎮",
    "categoria": "Juegos",
    "precio": 1,
    "cantidad": 0,
    "broche": false,
    "medidas": "1.5 × 1.4 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/6929e927-719c-450c-910d-9c974894917c.avif",
    "descripcion": "Una vida extra antes del lunes. ❤️",
    "alias": "pixel heart, corazon pixelado, corazon 8 bits, vida extra videojuego, 8 bit heart"
  },
  {
    "nombre": "ThunderCats, ¡HO! 🐱⚔️",
    "categoria": "Series",
    "precio": 2.25,
    "cantidad": 0,
    "broche": true,
    "medidas": "4.5 × 1.3 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/1725467245070-ff9c556e75a344a28be429f5bb33de68-goods.avif",
    "descripcion": "Visión más allá de lo evidente… menos para buscar las llaves. ⚔️",
    "alias": "sword of omens, espada del augurio, lion o thundercats, thunder thunder thundercats"
  },
  {
    "nombre": "88 millas por hora 🚘⚡",
    "categoria": "Películas",
    "precio": 2.25,
    "cantidad": 0,
    "broche": true,
    "medidas": "4.2 × 1.6 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/13b37f5e-714c-47e0-a2b9-e7f4b098530c.avif",
    "descripcion": "Solo te faltan el DeLorean y no romper la línea temporal. ⚡",
    "alias": "delorean, regreso al futuro, back to the future, 88 mph, maquina del tiempo"
  },
  {
    "nombre": "Más allá de las murallas 🪽⚔️",
    "categoria": "Anime",
    "precio": 2.5,
    "cantidad": 1,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/atc.avif",
    "descripcion": "Shinzou wo Sasageyo (y reza para no cruzarte un titán). ⚔️",
    "alias": "attack on titan, shingeki no kyojin, armin arlert, mikasa ackerman, levi ackerman, eren yeager, escuadron de exploracion, titanes",
    "piezas": [
      {
        "nombre": "Armin Arlert 📖",
        "medidas": "2.5 × 3.3 cm",
        "imagen": "Fotos/Pedido 11-26/01_Armin_Arlert.avif",
        "cantidad": 1,
        "precio": 2.5
      },
      {
        "nombre": "Mikasa Ackerman 🧣",
        "medidas": "2.5 × 3.3 cm",
        "imagen": "Fotos/Pedido 11-26/02_Mikasa_Ackerman.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Levi Ackerman ⚔️",
        "medidas": "2.5 × 3.3 cm",
        "imagen": "Fotos/Pedido 11-26/03_Levi_Ackerman.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Eren Yeager 🔥",
        "medidas": "2.5 × 3.3 cm",
        "imagen": "Fotos/Pedido 11-26/04_Eren_Yeager.avif",
        "cantidad": 0,
        "precio": 2.5
      }
    ],
    "precioPack": 8
  },
  {
    "nombre": "Yo soy Baymax 🤍🤖",
    "categoria": "Películas",
    "precio": 2,
    "cantidad": 1,
    "broche": true,
    "medidas": "2.2 × 2.8 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/02_Baymax_Clasico.avif",
    "descripcion": "Tu asistente médico personal, siempre listo para un abrazo.",
    "alias": "baymax, big hero 6, gran heroe 6, robot enfermero, hiro hamada"
  },
  {
    "nombre": "Una galaxia muy, muy lejana 🌌🚀",
    "categoria": "Películas",
    "precio": 2,
    "cantidad": 3,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/43bcf3f167f54205a82a67036eb2a69a-goods.avif",
    "descripcion": "La Fuerza, droides y cero excusas para fallar el tiro. 🚀",
    "alias": "star wars, bb8, r2d2, at at walker, x wing, estrella de la muerte, death star, droides galacticos",
    "piezas": [
      {
        "nombre": "BB-8 🤖",
        "medidas": "2.3 × 3.3 cm",
        "imagen": "Fotos/Pedido 11-26/05_BB-8.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "R2-D2 💙",
        "medidas": "2.4 × 3.3 cm",
        "imagen": "Fotos/Pedido 11-26/01_R2-D2.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "AT-AT Walker 🐘",
        "medidas": "2.6 × 3.3 cm",
        "imagen": "Fotos/Pedido 11-26/03_AT-AT.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "X-Wing Starfighter 🚀",
        "medidas": "3.7 × 3.3 cm",
        "imagen": "Fotos/Pedido 11-26/04_X-Wing.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Estrella de la Muerte 🌑",
        "medidas": "3.1 × 3.1 cm",
        "imagen": "Fotos/Pedido 11-26/02_Estrella_de_la_Muerte.avif",
        "cantidad": 0,
        "precio": 2
      }
    ],
    "precioPack": 8
  },
  {
    "nombre": "San Deadpool 🙏🔴",
    "categoria": "Películas",
    "precio": 2.25,
    "cantidad": 0,
    "broche": true,
    "medidas": "2 × 3.5 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/b752559c9d634e64afedaef1181bbcda-goods.avif",
    "descripcion": "Te salva… justo después de armar el problema. 🔴",
    "alias": "deadpool santo, san deadpool, wade wilson, mercenario bocazas"
  },
  {
    "nombre": "Todo bajo medida 📐",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "1.9 × 2.5 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/9f265fb0-9068-420c-8db9-1b1274b88a13.avif",
    "descripcion": "Para quien saca regla antes de opinar. 📐",
    "alias": "medir antes de actuar, precision milimetrica, calculos con regla, no dar paso sin medir"
  },
  {
    "nombre": "Demasiadas cosas en mente 🧠💭",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.6 × 3 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/03d9d76e526f4c3bb58e603deea54522-goods.avif",
    "descripcion": "Más pestañas abiertas en la cabeza que en el navegador. 🧠",
    "alias": "mente saturada, exceso de pensamientos, cabeza llena de formulas, sobrecarga mental"
  },
  {
    "nombre": "Los Sombrero de Paja en acción 🏴‍☠️",
    "categoria": "Anime",
    "precio": 2.25,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/6324e39e3c0849e9b6f5a8a2c60ba434-goods.avif",
    "descripcion": "Peleas, comida y cero días tranquilos en alta mar. 🏴‍☠️",
    "alias": "one piece, mugiwara, straw hat pirates, chopper, sanji, luffy, zoro, tripulacion sombrero de paja",
    "piezas": [
      {
        "nombre": "Chopper 🦌",
        "medidas": "3.3 × 3 cm",
        "imagen": "Fotos/Pedido 11-26/01_Chopper.avif",
        "cantidad": 0,
        "precio": 2.25
      },
      {
        "nombre": "Sanji 🚬",
        "medidas": "3.1 × 3.5 cm",
        "imagen": "Fotos/Pedido 11-26/02_Sanji.avif",
        "cantidad": 0,
        "precio": 2.25
      },
      {
        "nombre": "Luffy 👒",
        "medidas": "2.9 × 3.5 cm",
        "imagen": "Fotos/Pedido 11-26/03_Luffy.avif",
        "cantidad": 0,
        "precio": 2.25
      },
      {
        "nombre": "Zoro ⚔️",
        "medidas": "3.7 × 3.3 cm",
        "imagen": "Fotos/Pedido 11-26/04_Zoro.avif",
        "cantidad": 0,
        "precio": 2.25
      }
    ],
    "precioPack": 7.5
  },
  {
    "nombre": "El Señor de los Anillos en versión mini 💍🧙‍♂️",
    "categoria": "Películas",
    "precio": 2,
    "cantidad": 4,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/db89f8b0-5cfb-4883-b895-25b5a39af285.avif",
    "descripcion": "¡Mi tesoro!",
    "alias": "lord of the rings, lotr, tierra media, gandalf, aragorn, legolas, gollum, frodo bolson, mi tesoro",
    "piezas": [
      {
        "nombre": "Gandalf el Gris 🧙‍♂️",
        "medidas": "2.4 × 3.6 cm",
        "imagen": "Fotos/Pedido 11-26/03_Gandalf.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Aragorn ⚔️",
        "medidas": "2 × 3.6 cm",
        "imagen": "Fotos/Pedido 11-26/02_Aragorn.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Legolas 🏹",
        "medidas": "2.8 × 3.6 cm",
        "imagen": "Fotos/Pedido 11-26/04_Legolas.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Gollum 💍",
        "medidas": "2.9 × 3.3 cm",
        "imagen": "Fotos/Pedido 11-26/01_Gollum.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Frodo Bolsón 🍃",
        "medidas": "2.6 × 3.3 cm",
        "imagen": "Fotos/Pedido 11-26/05_Frodo.avif",
        "cantidad": 1,
        "precio": 2
      }
    ],
    "precioPack": 8
  },
  {
    "nombre": "Harry Potter ⚡🪄",
    "categoria": "Películas",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "4 × 1 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/1f37ca95-6f2b-4527-b8ef-8a671f7a6e73.avif",
    "descripcion": "La sigues viendo mil veces y esperando la carta. ⚡",
    "alias": "harry potter gafas, cicatriz relampago, niño mago, wizard boy, rayo en la frente"
  },
  {
    "nombre": "Gatitos Yin y Yang 🐈‍⬛☯️",
    "categoria": "Otros",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.6 × 3.4 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/a9b6bd17-e924-4c15-ae7c-8bd661482612.avif",
    "descripcion": "Uno es team siesta, el otro team 3 a.m. ☯️",
    "alias": "gatos yin yang, felinos dia y noche, gatos opuestos, dualidad felina, gatos blanco y negro"
  },
  {
    "nombre": "Order of the Phoenix 🐦‍🔥✨",
    "categoria": "Películas",
    "precio": 3,
    "cantidad": 1,
    "broche": true,
    "medidas": "4 × 2.3 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/bb4290de-b8dc-4167-998a-6f2225cfac4a.avif",
    "descripcion": "Porque Voldemort tampoco se iba a ir solo. 🔥",
    "alias": "order of the phoenix, orden del fenix, fenix de harry potter, resistencia contra voldemort"
  },
  {
    "nombre": "WALL-E y EVA 🤖💛",
    "categoria": "Películas",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.3 × 2.5 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/848c99d563df46059c2335dd36bfde39-goods.avif",
    "descripcion": "Dos robots, una plantita y más química que muchos. 🤖",
    "alias": "walle y eva pixar, pareja de robots, robots de pixar, robot y plantita, wall e eva juntos"
  },
  {
    "nombre": "Apollo 11 — 1969 🚀🌕",
    "categoria": "Otros",
    "precio": 2.5,
    "cantidad": 1,
    "broche": true,
    "medidas": "2.79 × 2.79 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/d85600e9-ecf5-4250-95f3-0fd25dd69e3f.avif",
    "descripcion": "El día en que la humanidad sí llegó puntual. 🌕",
    "alias": "apollo 11, mision lunar 1969, alunizaje, primer viaje a la luna, moon landing"
  },
  {
    "nombre": "Mötley Crüe 🤘🔥",
    "categoria": "Música",
    "precio": 2.5,
    "cantidad": 1,
    "broche": true,
    "medidas": "2.79 × 2.29 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/75d3390c-c40a-4d98-9bc3-24c3093ff669.avif",
    "descripcion": "Guitarras altas, glam ochentero y cero reglas. 🔥",
    "alias": "motley crue, glam metal, nikki sixx, vince neil, dr feelgood, rock de los angeles"
  },
  {
    "nombre": "Entre el sol y la luna 🌞🌙",
    "categoria": "Otros",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.79 × 3.05 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/a3cdd852-d9ea-4d1d-9476-a1e1a4524d1e.avif",
    "descripcion": "Mitad luz, mitad calma… según cuánto dormiste. 🌙",
    "alias": "sol y luna minimalista, dualidad sol luna, equilibrio de luz y oscuridad, astro dia noche"
  },
  {
    "nombre": "Magia en Hogwarts 🪄✨",
    "categoria": "Películas",
    "precio": 3,
    "cantidad": 3,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/d070ab487404497f9c0a76f7cc451496-goods.avif",
    "descripcion": "Clases, hechizos y otro problema para Harry. 🪄",
    "alias": "hogwarts trio, harry potter y hedwig, ron weasley, hermione granger, hechizos hogwarts",
    "piezas": [
      {
        "nombre": "Harry Potter y Hedwig 🦉",
        "medidas": "2.9 × 4.8 cm",
        "imagen": "Fotos/Pedido 11-26/01_Harry_Potter_y_Hedwig.avif",
        "cantidad": 1,
        "precio": 3
      },
      {
        "nombre": "Ron Weasley 🧣",
        "medidas": "1.8 × 4.8 cm",
        "imagen": "Fotos/Pedido 11-26/02_Ron_Weasley.avif",
        "cantidad": 1,
        "precio": 3
      },
      {
        "nombre": "Hermione Granger 📚",
        "medidas": "2.3 × 3.5 cm",
        "imagen": "Fotos/Pedido 11-26/03_Hermione_Granger.avif",
        "cantidad": 1,
        "precio": 3
      }
    ],
    "precioPack": 7.5
  },
  {
    "nombre": "Los Vengadores reunidos 🅰️💜",
    "categoria": "Películas",
    "precio": 3,
    "cantidad": 0,
    "broche": true,
    "medidas": "3 × 3.4 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/6fbe6e0e-a4dc-4b73-b24f-278782a57547.avif",
    "descripcion": "Esa \"A\" aparece y ya sabes que algo grande está por pasar.",
    "alias": "avengers endgame, vengadores clasicos, logo a avengers, equipo avengers, los vengadores",
    "piezas": [
      {
        "nombre": "Avengers End Game💜",
        "medidas": "3 × 3.4 cm",
        "imagen": "",
        "cantidad": 0,
        "precio": 3
      },
      {
        "nombre": "Avengers clásico 🩶",
        "medidas": "3 × 3.4 cm",
        "imagen": "",
        "cantidad": 0,
        "precio": 3
      }
    ],
    "precioPack": 5
  },
  {
    "nombre": "Allergic to Stupid People 🙄",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.5 × 2.2 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/1ff3fad3-037f-4c29-a28b-9f807daf3a0c.avif",
    "descripcion": "Recomendado cuando la paciencia anda de vacaciones. 🙄",
    "alias": "allergic to stupid people, alergico a gente estupida, intolerancia a tontos, sarcasmo antipaticos"
  },
  {
    "nombre": "Entre notas y canciones 🎙️🎶",
    "categoria": "Música",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "1.3 × 3.2 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/87afaa41-6867-4dad-8876-df0ffd518db2.avif",
    "descripcion": "Empiezas tarareando y terminas dando concierto en la ducha. 🎶",
    "alias": "cantar a todo pulmon, tararear canciones, microfono cantante, voz cantante, notas vocales"
  },
  {
    "nombre": "Soda Stereo 🎸💛",
    "categoria": "Música",
    "precio": 2.5,
    "cantidad": 1,
    "broche": true,
    "medidas": "4.4 × 4.4 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/e3465000e716450383a85ba8aaa5b37d-goods.avif",
    "descripcion": "Pones una canción y terminas oyendo todo el disco. 💛",
    "alias": "soda stereo, gustavo cerati, rock argentino, de musica ligera, persiana americana"
  },
  {
    "nombre": "DOOM en modo retro 💾👹",
    "categoria": "Juegos",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.54 × 2.79 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/15344c0e-5020-4bb4-8f6a-a5583125d5b9.avif",
    "descripcion": "Si tiene pantalla, seguro corre DOOM. 👹",
    "alias": "doomguy, demonios retro, doom clasico, id software, shooter retro"
  },
  {
    "nombre": "Un like pa' ti ❤️",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "1.8 × 1.4 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/c0bbe43da8cd943c787c31af4d41672b.avif",
    "descripcion": "El corazoncito que sí alegra el día. ❤️",
    "alias": "un like pa ti, corazon notificacion, me gusta redes, corazon rojo instagram, like button"
  },
  {
    "nombre": "Happee Birthdae Harry 🎂⚡",
    "categoria": "Películas",
    "precio": 3,
    "cantidad": 1,
    "broche": true,
    "medidas": "4.2 × 4.2 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/Chapa de cumpleaños Happee Harry.avif",
    "descripcion": "Chueco, aplastado y hecho con cariño por Hagrid. 🎂",
    "alias": "happee birthdae harry, pastel de hagrid, tarta cumpleaños hogwarts, pastel rosa de harry"
  },
  {
    "nombre": "Miss Minutes de Loki ⏰🧡",
    "categoria": "Series",
    "precio": 2.25,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.79 × 2.79 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/ca9789f5-882b-4d54-8452-34956dd87217.avif",
    "descripcion": "¡Hey, y'all! La TVA vigila cada segundo de la línea temporal.",
    "alias": "miss minutes, tva, autoridad de variacion temporal, reloj naranja loki, timeline authority"
  },
  {
    "nombre": "El Señor de la Noche 🦇",
    "categoria": "Películas",
    "precio": 2.5,
    "cantidad": 1,
    "broche": true,
    "medidas": "2.9 × 3.3 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/e2d33764-a119-4945-9777-81f00075f3da.avif",
    "descripcion": "Multimillonario, pero igual prefiere salir de noche. 🦇",
    "alias": "batman, dark knight, caballero oscuro, gotham, bruce wayne"
  },
  {
    "nombre": "I'm Literally Just a Girl 🎀💗",
    "categoria": "Otros",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.5 × 3.4 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/dd4ae6438e5f4ff8b3aec01c9314b1e4-goods.avif",
    "descripcion": "Lacitos, corazones y cero explicaciones. Just a girl.",
    "alias": "im literally just a girl, just a girl, girlhood, lacitos rosa, girlie aesthetic"
  },
  {
    "nombre": "Música en cada nota 🎼",
    "categoria": "Música",
    "precio": 5,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.9 × 3.6 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/3b7b9384a4b24de3bfcb0e84bbb4acdc-goods.avif",
    "descripcion": "Porque hay cosas que solo se pueden expresar con música.",
    "alias": "music is my escape, music makes memories, notas musicales, melodia recuerdos, pin musical",
    "piezas": [
      {
        "nombre": "Music 🎼",
        "medidas": "2.9 × 3.6 cm",
        "imagen": "Fotos/Pedido 11-26/01_Music.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Music Is My Escape 🎧",
        "medidas": "2.9 × 3.6 cm",
        "imagen": "Fotos/Pedido 11-26/02_Music_Is_My_Escape.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Music Makes Memories 🎶",
        "medidas": "2.9 × 3.6 cm",
        "imagen": "Fotos/Pedido 11-26/03_Music_Makes_Memories.avif",
        "cantidad": 0,
        "precio": 2
      }
    ],
    "precioPack": 5
  },
  {
    "nombre": "Una noche estrellada de amor 🌌💙",
    "categoria": "Otros",
    "precio": 2.25,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.2 × 3.1 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/1cca56c8-4123-487b-a8db-602e506d6df2.avif",
    "descripcion": "Van Gogh con cielo de postal y cero drama. 🌌",
    "alias": "starry night, noche estrellada van gogh, van gogh, cielo remolino, pintura postimpresionista"
  },
  {
    "nombre": "El Principito entre estrellas 🌟🌙",
    "categoria": "Otros",
    "precio": 3,
    "cantidad": 0,
    "broche": true,
    "medidas": "4.16 × 4.8 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/a695da6bc5c26fc7b6b2cffc819a6dc6.avif",
    "descripcion": "Lo esencial es invisible… como las ganas de madrugar. ✨",
    "alias": "el principito, little prince, asteroide b612, lo esencial invisible a los ojos, zorro del principito"
  },
  {
    "nombre": "No hay lugar como localhost 💻🏠",
    "categoria": "Otros",
    "precio": 1.5,
    "cantidad": 1,
    "broche": true,
    "medidas": "3.1 × 2 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/39449d402cec44e598c0636c66cf1733-goods.avif",
    "descripcion": "Wi-Fi, cama y 127.0.0.1: hogar dulce hogar. 💻",
    "alias": "no hay lugar como localhost, hogar localhost, localhost wifi cama, home sweet localhost"
  },
  {
    "nombre": "Jiji en modo michi 🐈‍⬛💛",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.9 × 3.3 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/ab60fa9c00b04171b5420bc3f14e57ea-goods.avif",
    "descripcion": "Ojitos amarillos y juicio silencioso de michi. 🐈‍⬛",
    "alias": "jiji, kiki delivery service, servicio de entregas kiki, jiji de ghibli, gato de kiki"
  },
  {
    "nombre": "Mapache con permiso de desorden 🦝💜",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 1,
    "broche": true,
    "medidas": "2.6 × 3.2 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/131cf83e7e0c4a948ce7c8f9e6d54ef8-goods.avif",
    "descripcion": "Pequeño, adorable y con ganas de armar un poquito de caos. ✨",
    "alias": "raccoon chaos, caos morado, bandido morado, criatura traviesa, mapache caotico, caos en modo mapache, chaos, mapache"
  },
  {
    "nombre": "Escandalosos 🐻🐼🐻‍❄️",
    "categoria": "Series",
    "precio": 2,
    "cantidad": 2,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/bbb2b917-b192-4327-b845-9d7d30c630de.avif",
    "descripcion": "Tres hermanos y cero planes sin meterse en algo. 🐻",
    "alias": "we bare bears, escandalosos, pardo panda polar, bear stack, torre de osos, abrazo de ositos, los escandalosos siempre juntos",
    "piezas": [
      {
        "nombre": "Los Escandalosos en apuros 🐻",
        "medidas": "2.9 × 2.3 cm",
        "imagen": "Fotos/Pedido 11-26/01_Los_Escandalosos_en_apuros.avif",
        "cantidad": 0,
        "precio": 2.25
      },
      {
        "nombre": "Abrazo de ositos 💗",
        "medidas": "3.2 × 2.7 cm",
        "imagen": "Fotos/Pedido 11-26/03_La_clasica_torre_de_osos.avif",
        "cantidad": 0,
        "precio": 2.25
      },
      {
        "nombre": "La clásica torre de osos 🐼",
        "medidas": "2.7 × 3 cm",
        "imagen": "Fotos/Pedido 11-26/04_Ositos_uno_sobre_otro.avif",
        "cantidad": 1,
        "precio": 2.25
      },
      {
        "nombre": "Ositos uno sobre otro 🧸",
        "medidas": "1.9 × 3.5 cm",
        "imagen": "Fotos/Pedido 11-26/02_Abrazo_de_ositos.avif",
        "cantidad": 1,
        "precio": 2.25
      }
    ]
  },
  {
    "nombre": "Más elegante que uno 🐧",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 1,
    "broche": true,
    "medidas": "2 × 3 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/29bf2750-156b-4315-8451-80805dadce42.avif",
    "descripcion": "Ya vino en esmoquin, mejor vestido que uno. 🐧",
    "alias": "pinguino esmoquin, tuxedo penguin, pinguino minimalista, ave antartica, traje blanco negro, pingüino en blanco y negro, pingüino"
  },
  {
    "nombre": "Universo cromático 🎨🪐",
    "categoria": "Otros",
    "precio": 3,
    "cantidad": 0,
    "broche": true,
    "medidas": "4.9 × 4.9 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/bb7a9ffa-f0b5-4462-8fcf-2d3789641501.avif",
    "descripcion": "Todo el círculo cromático dando vueltas con estilo. 🎨",
    "alias": "saturno cromatico, rueda de colores, teoria del color, planeta colores, universo cromatico"
  },
  {
    "nombre": "Graduation Bear de Kanye West 🐻🎓",
    "categoria": "Música",
    "precio": 8,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/S089e39b3014948ea8ced55812e73fad1K.png_220x220.png_.avif",
    "descripcion": "El oso más icónico de Ye, directo de la era Graduation. 🎶",
    "alias": "graduation bear, kanye west, ye, dropout bear, oso graduacion, album graduation"
  },
  {
    "nombre": "¡Pokémon en modo mini! ⚡",
    "categoria": "Anime",
    "precio": 1,
    "cantidad": 2,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/Sa01379996c96461594476db9c86dcf33L.jpg_220x220q75.jpg_.avif",
    "descripcion": "Un poquito de Pokémon nunca está de más. ⚡",
    "alias": "psyduck, charmander, jigglypuff, bulbasaur, gengar, squirtle, pikachu, pokemon mini, pokemon chibi",
    "piezas": [
      {
        "nombre": "Psyduck 💫",
        "medidas": "",
        "imagen": "Fotos/Pedido 11-26/Psyduck_Pin.avif",
        "cantidad": 1,
        "precio": 1
      },
      {
        "nombre": "Charmander 🔥",
        "medidas": "",
        "imagen": "Fotos/Pedido 11-26/Charmander_Pin.avif",
        "cantidad": 0,
        "precio": 1
      },
      {
        "nombre": "Jigglypuff 🎤",
        "medidas": "",
        "imagen": "Fotos/Pedido 11-26/Jigglypuff_Pin.avif",
        "cantidad": 0,
        "precio": 1
      },
      {
        "nombre": "Bulbasaur 🌱",
        "medidas": "",
        "imagen": "Fotos/Pedido 11-26/Sdf973f046af346c6b7505addf348fa4fD.jpg_220x220q75.jpg_.avif",
        "cantidad": 0,
        "precio": 1
      },
      {
        "nombre": "Gengar 👻",
        "medidas": "",
        "imagen": "Fotos/Pedido 11-26/Se0e65cc700684c5b95c5f2f949ef05c7r.jpg_220x220q75.jpg_.avif",
        "cantidad": 0,
        "precio": 1
      },
      {
        "nombre": "Squirtle 💧",
        "medidas": "",
        "imagen": "Fotos/Pedido 11-26/Squirtle_Gafas_Pin.avif",
        "cantidad": 1,
        "precio": 1
      },
      {
        "nombre": "Pikachu ⚡",
        "medidas": "",
        "imagen": "Fotos/Pedido 11-26/Pikachu_Pin.avif",
        "cantidad": 0,
        "precio": 1
      }
    ],
    "precioPack": 10
  },
  {
    "nombre": "¡Los iniciales de Kanto! ⚡",
    "categoria": "Anime",
    "precio": 2,
    "cantidad": 1,
    "broche": true,
    "medidas": "4.5 × 3.5 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/Pokemon_Equipo_Clasico_Pin.avif",
    "descripcion": "Cuatro favoritos, una sola aventura. ¡Atrápalos a todos! 🔴",
    "alias": "iniciales kanto, kanto starters, bulbasaur charmander squirtle, pokemon primera generacion, starters pokemon"
  },
  {
    "nombre": "Dragon Ball Z 🐉",
    "categoria": "Anime",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/S0c1ba8118b754b0890a55ac041d74addS.jpg_220x220q75.jpg_.avif",
    "descripcion": "Siete esferas, mil gritos y un capítulo entero cargando ki. 🐉",
    "alias": "dragon ball z, dbz, guerreros z, saiyajin, esfera del dragon, logo dbz"
  },
  {
    "nombre": "South Park y sus locuras ❄️",
    "categoria": "Series",
    "precio": 2,
    "cantidad": 4,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/South_Park_Pack_Pin.avif",
    "descripcion": "Planes de Cartman y cero días normales para Kenny. ❄️",
    "alias": "south park, cartman, kyle, kenny, butters, stan marsh, professor chaos, parque sur",
    "piezas": [
      {
        "nombre": "Cartman 🧢",
        "medidas": "3.0 × 2.8 cm",
        "imagen": "Fotos/Pedido 11-26/Eric_Cartman_Pin.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Cartman mago 🪄",
        "medidas": "",
        "imagen": "",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Profesor Caos (Butters) 🦹",
        "medidas": "",
        "imagen": "Fotos/Pedido 11-26/South_Park_Superheroe_Pin.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Kyle 🟢",
        "medidas": "3.0 × 2.4 cm",
        "imagen": "Fotos/Pedido 11-26/Kyle_Broflovski_Pin.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Kenny 🧡",
        "medidas": "3.0 × 2.3 cm",
        "imagen": "Fotos/Pedido 11-26/Kenny_McCormick_Pin.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Butters 💛",
        "medidas": "",
        "imagen": "Fotos/Pedido 11-26/Butters_Stotch_Pin.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Stan 🔵",
        "medidas": "2.9 × 1.9 cm",
        "imagen": "Fotos/Pedido 11-26/Stan_Marsh_Pin.avif",
        "cantidad": 1,
        "precio": 2
      }
    ],
    "precioPack": 10
  },
  {
    "nombre": "Guns N' Roses 🌹🎸",
    "categoria": "Música",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/S8e3b730dc09e4ed9a2888d7c0ffedc7ct.jpg_220x220q75.jpg_.avif",
    "descripcion": "Puro solo eterno y nostalgia noventera. 🌹",
    "alias": "guns n roses, axl rose, slash, november rain, sweet child o mine, appetite for destruction"
  },
  {
    "nombre": "Doctor Doom mini 🟢",
    "categoria": "Películas",
    "precio": 1.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.5 × 3.6 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 11-26/H85f784ac9086489e8191eb440e7b88f7y.jpg_220x220q75.jpg_.avif",
    "descripcion": "Energía de villano que siempre llega con plan B. 🟢",
    "alias": "doctor doom, victor von doom, latveria, villano enmascarado verde, doom marvel"
  },
  {
    "nombre": "Vaquero al atardecer 🤠",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 1,
    "broche": true,
    "medidas": "3 x 1.8 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/d6c4bcad-5182-4c6b-b5de-3cb67e527192.avif",
    "descripcion": "Última cabalgata antes de que baje el sol. 🌅",
    "alias": "vaquero western, cowboy sunset, viejo oeste, cowboy al atardecer, cabalgata"
  },
  {
    "nombre": "Agente P 🕵️",
    "categoria": "Series",
    "precio": 2.25,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.5 × 3.5 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/5d0a279868e146a5b794b4b359257151-goods.avif",
    "descripcion": "Solo un ornitorrinco… hasta que se pone el sombrero. 🕵️",
    "alias": "agente p, agente secreto con sombrero, ornitorrinco espia, phineas y ferb, doofenshmirtz"
  },
  {
    "nombre": "Riddikulus 🪄",
    "categoria": "Películas",
    "precio": 2.25,
    "cantidad": 1,
    "broche": true,
    "medidas": "3 × 1.3 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/b5a505ba-e412-4459-b126-93d546866023.avif",
    "descripcion": "El mejor hechizo para reírse del miedo. ✨",
    "alias": "riddikulus, boggart, hechizo contra boggarts, ridikulus, hechizo de transformacion"
  },
  {
    "nombre": "La suma de Gauss 🧮",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.5 × 1.7 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/5e3d19bd-4521-4a83-81b0-9b1547afbbc5.avif",
    "descripcion": "Para qué sumar uno por uno si ya existe la fórmula. 🧮",
    "alias": "formula de gauss, suma de numeros naturales, gauss 1 a n, progresion aritmetica, suma consecutiva"
  },
  {
    "nombre": "I'm Not a Robot 🤖",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 1,
    "broche": true,
    "medidas": "3.4 × 1 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/57685a1d-9fbe-419d-960b-d6e3950e18be.avif",
    "descripcion": "Confirmar que eres humano nunca había sido tan sospechoso. ✅",
    "alias": "captcha, verificacion humana, no soy robot, im not a robot, checkbox robot"
  },
  {
    "nombre": "Kirby con cuchillo 🔪",
    "categoria": "Juegos",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.4 × 3 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/4d3e8adc-59c1-43ee-ae3c-c7ffb06d7145.avif",
    "descripcion": "Ternura máxima con intenciones sospechosas. 💗",
    "alias": "kirby cuchillo, kirby rosa, pink puffball, kirby knife, nintendo kirby"
  },
  {
    "nombre": "Mario mapache 🦝",
    "categoria": "Juegos",
    "precio": 2,
    "cantidad": 1,
    "broche": true,
    "medidas": "3.05 × 3.56 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/0691193273f04ed58f48a7cbbe361e93-goods.avif",
    "descripcion": "Una hojita y ya te crees piloto comercial. 🍃",
    "alias": "tanooki mario, mario mapache, super leaf, mario bros 3, cola de mapache mario"
  },
  {
    "nombre": "Lechuga con mala actitud 🌱",
    "categoria": "Juegos",
    "precio": 1.5,
    "cantidad": 1,
    "broche": true,
    "medidas": "2 × 3 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/dcd64056-7398-4a51-979b-4d66356d36cf.avif",
    "descripcion": "En el Reino Champiñón hasta el jardín muerde. 🍄",
    "alias": "planta piraña, piranha plant, mario planta carnivora, planta tuberia, reino champiñon, planta piraña de mario, mario"
  },
  {
    "nombre": "Dory 🐟",
    "categoria": "Películas",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "3 × 2.8 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/f2d5b776a0c04c9eaea70b34d1826889-goods.avif",
    "descripcion": "Olvida todo menos seguir nadando. 🌊",
    "alias": "dory, buscando a nemo, finding nemo, just keep swimming, pez cirujano azul"
  },
  {
    "nombre": "Todo bien (mentira) 🙃",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 1,
    "broche": true,
    "medidas": "2.8 × 2.5 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/2cdd477b-f802-49b9-9b81-755d92c6cf77.avif",
    "descripcion": "Todo bajo control… supuestamente. 🔪",
    "alias": "im fine, cuchillo en la cabeza, everything is fine, head knife, tranquilidad sospechosa, i'm fine"
  },
  {
    "nombre": "Por La MaÑaNa CaFé, PoR La TaRDe RoN ☕",
    "categoria": "Música",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "3 × 3.3 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/4.avif",
    "descripcion": "Horario oficial del fin de semana. ☕",
    "alias": "por la mañana cafe por la tarde ron, cafe y ron, ron por la tarde, cafe ron"
  },
  {
    "nombre": "Bluey y Bingo en acción 🐾",
    "categoria": "Series",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/398b4cd5186442209e67b66f8e4d1765-goods.avif",
    "descripcion": "Juegos, ocurrencias y conciertos improvisados. 🎹",
    "alias": "bluey, bingo heeler, blue heeler sisters, bluey teclado, bluey pensativa, bluey traviesa",
    "piezas": [
      {
        "nombre": "Bluey pensativa 💙",
        "medidas": "2.1 × 3.1 cm",
        "imagen": "Fotos/Pedido 9-26/03_Bluey_pensativa.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Bluey haciendo travesuras 😜",
        "medidas": "1.5 × 3 cm",
        "imagen": "Fotos/Pedido 9-26/04_Bluey_jugando.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Bingo feliz 🧡",
        "medidas": "2 × 2.8 cm",
        "imagen": "Fotos/Pedido 9-26/02_Bingo_feliz.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Bluey con teclado 🎹",
        "medidas": "2.5 × 3 cm",
        "imagen": "Fotos/Pedido 9-26/01_Bluey_con_teclado.avif",
        "cantidad": 0,
        "precio": 2
      }
    ],
    "precioPack": 6.5
  },
  {
    "nombre": "Nah, I'd Win 😎",
    "categoria": "Anime",
    "precio": 2.25,
    "cantidad": 0,
    "broche": true,
    "medidas": "2 × 2.8 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/32d5f5b4-0255-4e64-b1ad-1df82a879fa4.avif",
    "descripcion": "Las últimas palabras antes del desastre. 💀",
    "alias": "nah id win, gojo, satoru gojo, jujutsu kaisen, confident gojo"
  },
  {
    "nombre": "Cero aro, puro ego 🏀",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 1,
    "broche": true,
    "medidas": "2.79 × 2.54 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/a5c93d5c-a25a-473f-84fc-58049c3952d4.avif",
    "descripcion": "Limpiecito, sin tocar el aro. 🔥",
    "alias": "swish, canasta basket, tiro limpio baloncesto, basketball hoop, triple perfecto, canasta perfecta, canasta"
  },
  {
    "nombre": "Jet de combate ✈️",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.2 × 2.2 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/76d9ae73-db4b-4913-a4ab-91282d6e3730.avif",
    "descripcion": "Más rápido que responder mensajes. 💨",
    "alias": "fighter jet, avion caza, jet militar, caza supersonico, avion de guerra"
  },
  {
    "nombre": "Dinosaurio de Chrome 🦖",
    "categoria": "Juegos",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "3 × 3.3 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/59bb7561a5324872a04330b9185716f1-goods.avif",
    "descripcion": "Sin Wi-Fi, pero con ganas de romper el récord. 🎮",
    "alias": "chrome dino, dinosaurio chrome, juego sin internet, t rex sin conexion, chrome dinosaur game"
  },
  {
    "nombre": "La firma de Andy ✍️",
    "categoria": "Películas",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/Andy Enamel Pins in Hand.avif",
    "descripcion": "Los juguetes tienen dueño, y todos saben quién es. 🤠",
    "alias": "toy story, firma de andy, andys toys, woody buzz, woody y buzz, toy story pin",
    "piezas": [
      {
        "nombre": "Woody 🤠",
        "medidas": "3.2 × 1.3 cm",
        "imagen": "Fotos/Pedido 9-26/glossy_andy_capsule_enamel_pin.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Buzz 🚀",
        "medidas": "3.2 × 2.1 cm",
        "imagen": "Fotos/Pedido 9-26/andy_purple_enamel_pin.avif",
        "cantidad": 0,
        "precio": 2.5
      }
    ],
    "precioPack": 4.25
  },
  {
    "nombre": "Las Chicas Superpoderosas 💗",
    "categoria": "Series",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/177ed24b-1250-4b75-a7e1-71814757f731.avif",
    "descripcion": "Azúcar, flores y muchos colores... ¡y una dosis extra de poder! 💥",
    "alias": "powerpuff girls, chicas superpoderosas clasicas, azucar flores colores, bombon bellota burbuja, trio saltadilla",
    "piezas": [
      {
        "nombre": "Bombón ❤️",
        "medidas": "3.6 × 2.6 cm",
        "imagen": "Fotos/Pedido 9-26/glossy_blossom_inspired_heart_pin.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Bellota 💚",
        "medidas": "3.6 × 2.6 cm",
        "imagen": "Fotos/Pedido 9-26/glossy_green_heart_enamel_pin.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Burbuja 💙",
        "medidas": "3.6 × 2.6 cm",
        "imagen": "Fotos/Pedido 9-26/bubbles_inspired_heart_enamel_pin.avif",
        "cantidad": 0,
        "precio": 2.5
      }
    ],
    "precioPack": 6.5
  },
  {
    "nombre": "Universo Marvel 💥",
    "categoria": "Películas",
    "precio": 2,
    "cantidad": 5,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/37581c627e964adfaa07b62bd381cd6e-goods.avif",
    "descripcion": "Héroes, villanos y cero días tranquilos en Nueva York. ⚡",
    "alias": "marvel heroes, pantera negra, doctor strange, capitan america, spider man, loki, bruja escarlata, capitana marvel, viuda negra, wolverine, venom, iron man, hulk, thanos, thor, doctor doom, universo marvel en accion",
    "piezas": [
      {
        "nombre": "Pantera Negra 🐾",
        "medidas": "4.1 × 4.9 cm",
        "imagen": "Fotos/Pedido 9-26/01_Pantera_Negra.avif",
        "cantidad": 0,
        "precio": 1.5
      },
      {
        "nombre": "Doctor Strange 🔮",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/02_Doctor_Strange.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Capitán América 🛡️",
        "medidas": "3.1 × 4.7 cm",
        "imagen": "Fotos/Pedido 9-26/03_Capitan_America.avif",
        "cantidad": 1,
        "precio": 1.5
      },
      {
        "nombre": "Spider-Man 🕷️",
        "medidas": "3.9 × 3.5 cm",
        "imagen": "Fotos/Pedido 9-26/04_Spider_Man.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Loki 🐍",
        "medidas": "3.1 × 4.6 cm",
        "imagen": "Fotos/Pedido 9-26/05_Loki.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Bruja Escarlata ❤️",
        "medidas": "3.1 × 4.2 cm",
        "imagen": "Fotos/Pedido 9-26/06_Bruja_Escarlata.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Capitana Marvel ⭐",
        "medidas": "3.8 × 4.2 cm",
        "imagen": "Fotos/Pedido 9-26/07_Capitana_Marvel.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Viuda Negra 🕸️",
        "medidas": "2.7 × 4.5 cm",
        "imagen": "Fotos/Pedido 9-26/08_Viuda_Negra.avif",
        "cantidad": 1,
        "precio": 1.5
      },
      {
        "nombre": "Wolverine 🐺",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/09_Wolverine.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Venom 👅",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/10_Venom.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Iron Man 🤖",
        "medidas": "3.8 × 4 cm",
        "imagen": "Fotos/Pedido 9-26/11_Iron_Man.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Hulk 💚",
        "medidas": "3 × 4 cm",
        "imagen": "Fotos/Pedido 9-26/12_Hulk.avif",
        "cantidad": 1,
        "precio": 1.5
      },
      {
        "nombre": "Thanos 💎",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/13_Thanos.avif",
        "cantidad": 1,
        "precio": 1.5
      },
      {
        "nombre": "Spider-Man simbionte 🖤",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/14_Spider_Man_Simbionte.avif",
        "cantidad": 0,
        "precio": 1.5
      },
      {
        "nombre": "Thor ⚡",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/15_Thor.avif",
        "cantidad": 1,
        "precio": 1.5
      },
      {
        "nombre": "Doctor Doom 👑",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/16_Doctor_Doom.avif",
        "cantidad": 0,
        "precio": 2
      }
    ]
  },
  {
    "nombre": "Cosmo y Wanda en modo mágico 🪄",
    "categoria": "Series",
    "precio": 2.25,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/371076d2-f2a1-453c-a269-52f179e82f0b.avif",
    "descripcion": "Un deseo, dos varitas, caos asegurado. ✨",
    "alias": "fairly oddparents, padrinos magicos, cosmo, wanda, timmy turner, varitas magicas",
    "piezas": [
      {
        "nombre": "Wanda 🩷",
        "medidas": "2.9 × 3.4 cm",
        "imagen": "Fotos/Pedido 9-26/8d027ad8-ab62-4083-9109-c18e7da33267_converted.avif",
        "cantidad": 0,
        "precio": 2.25
      },
      {
        "nombre": "Cosmo 💚",
        "medidas": "2.7 × 3.3 cm",
        "imagen": "Fotos/Pedido 9-26/a3ca075b-0caa-4e1d-9582-020e2bb76f10_converted.avif",
        "cantidad": 0,
        "precio": 2.25
      }
    ],
    "precioPack": 4
  },
  {
    "nombre": "Hollow Knight 🗡️",
    "categoria": "Juegos",
    "precio": 2,
    "cantidad": 1,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/552e04ec-0b24-45ba-9cde-e299470c95b0.avif",
    "descripcion": "Pequeños guerreros, almas perdidas y cero mapa gratis. 🐛",
    "alias": "hollow knight, hallownest, hornet, esencia carmesi, esencia azul, caballero azul, guerrero de las rosas, larvas, viajero hallownest, hollow knight y los secretos de hallownest",
    "piezas": [
      {
        "nombre": "Esencia carmesí de Hollow Knight ❤️",
        "medidas": "2.5 × 3.2 cm",
        "imagen": "Fotos/Pedido 9-26/87ff1fc3-e6ef-4c9d-b77e-3e1797e07573_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Esencia azul de Hollow Knight 🧪",
        "medidas": "2.6 × 3.2 cm",
        "imagen": "Fotos/Pedido 9-26/9b889cac-92b5-4958-966b-59394195287f_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Hornet escarlata 🧵",
        "medidas": "2.3 × 3.5 cm",
        "imagen": "Fotos/Pedido 9-26/dd29e732-a9f1-49c5-9169-c669d368100b_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Caballero azul de Hallownest 💙",
        "medidas": "2.4 × 3.5 cm",
        "imagen": "Fotos/Pedido 9-26/a156b6b8-0846-4efc-8d26-49f92b91d661_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Caballero entre flores 🌺",
        "medidas": "3.2 × 3.3 cm",
        "imagen": "Fotos/Pedido 9-26/ac1d9e7f-d46b-4448-a8d4-8e1e5d424de2_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Guerrero de las rosas 🌸",
        "medidas": "3.1 × 3.2 cm",
        "imagen": "Fotos/Pedido 9-26/dde0e3a5-e495-49e8-a7da-b27e91f60118_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Caballero y las larvas 🐛",
        "medidas": "3.1 × 3.2 cm",
        "imagen": "Fotos/Pedido 9-26/9c16e5b6-f1a2-4764-be0c-81e090379707_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Viajero de Hallownest 🏮",
        "medidas": "2.8 × 3.2 cm",
        "imagen": "Fotos/Pedido 9-26/25b7eaba-5b71-49ba-adb7-f56f9c33e258_converted.avif",
        "cantidad": 1,
        "precio": 2.5
      }
    ],
    "precioPack": 16.5
  },
  {
    "nombre": "Hello Kitty en el multiverso 🕸️",
    "categoria": "Películas",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/fe280aff-981f-4ffe-a8a8-bd58240f0c74.avif",
    "descripcion": "Hasta Hello Kitty tiene su versión arácnida. 🕷️",
    "alias": "hello kitty miles morales, hello kitty spider gwen, spider kitty, sanrio spiderverse, kitty arácnida",
    "piezas": [
      {
        "nombre": "Hello Kitty estilo Miles Morales 🕷️",
        "medidas": "3 × 2.7 cm",
        "imagen": "Fotos/Pedido 9-26/55cf703f-c524-43f3-9d56-e5a9dd0144e2_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Hello Kitty estilo Spider-Gwen 🩷",
        "medidas": "3 × 2.7 cm",
        "imagen": "Fotos/Pedido 9-26/a15fbc87-be5f-48a6-a2a8-92a4a510522e_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      }
    ],
    "precioPack": 4.5
  },
  {
    "nombre": "Pinky y Cerebro 🧠",
    "categoria": "Series",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/1726219721508-620a839d24714a3583c0afe0ab3b6c50-goods.avif",
    "descripcion": "El mismo plan de siempre: tratar de conquistar el mundo. 🐭",
    "alias": "pinky y cerebro, animaniacs, conquistar el mundo, pinky mouse, brain mouse, plan maestro ratones, pinky y cerebro conquistando el mundo",
    "piezas": [
      {
        "nombre": "Cerebro 🧠",
        "medidas": "2.9 × 3.3 cm",
        "imagen": "Fotos/Pedido 9-26/Cerebro_pin.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Pinky 🐭",
        "medidas": "1.7 × 3.5 cm",
        "imagen": "Fotos/Pedido 9-26/Pinky_pin.avif",
        "cantidad": 0,
        "precio": 2.5
      }
    ],
    "precioPack": 4
  },
  {
    "nombre": "Rick y Morty 🌀",
    "categoria": "Series",
    "precio": 2,
    "cantidad": 3,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/ff59699f-bb08-4ba6-b1dc-adcca5bc5200.avif",
    "descripcion": "Portales, pepinillos y otro experimento fuera de control. 🧪",
    "alias": "rick and morty, rick sanchez, pickle rick, portal gun, multiverso rick, walter white morty, familia smith, nave espacial rick, rick y morty por el multiverso",
    "piezas": [
      {
        "nombre": "Rick y Morty en el portal 🌀",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/Rick_Morty_Portal.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Pickle Rick en conserva 🥒",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/Pickle_Rick_Frasco.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Rick y Morty dimensionales 🌌",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/Rick_Morty_Dimension.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Rick Sánchez 🧪",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/Rick_Sanchez.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Familia Smith 👨‍👩‍👧‍👦",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/Familia_Smith.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Rick y Morty con pistola de portales 🔫",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/Rick_Morty_Pistola_Portales.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Walter White y Morty 🧪",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/Walter_White_Morty.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Fotografía de Rick y Morty 📸",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/Rick_Morty_Fotografia.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Nave espacial de Rick 🛸",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/Nave_Espacial.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Billete de Rick Sánchez 💵",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/Billete_Rick_Sanchez.avif",
        "cantidad": 0,
        "precio": 2
      }
    ],
    "precioPack": 15
  },
  {
    "nombre": "Snoopy en su casita 🏠",
    "categoria": "Series",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/d89b278b4b5248d39b2e6ae4a007b6a3-goods.avif",
    "descripcion": "El mejor plan del día: echado arriba de la casa. 🐶",
    "alias": "snoopy casita, snoopy doghouse, woodstock, snoopy flores, snoopy playa, snoopy otoño, snoopy navideño casita",
    "piezas": [
      {
        "nombre": "Snoopy navideño en su casita 🎅",
        "medidas": "2.5 × 3.3 cm",
        "imagen": "Fotos/Pedido 9-26/07d64b61-4813-436b-8ef1-37b2cfaf31c0_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Snoopy y Woodstock navideños 🎄",
        "medidas": "2.8 × 3.2 cm",
        "imagen": "Fotos/Pedido 9-26/4c4e8cc6-0f5b-43b3-a35d-9829cef6ae67_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Snoopy playero en su casita 🏖️",
        "medidas": "2.4 × 3.4 cm",
        "imagen": "Fotos/Pedido 9-26/93e45547-4b51-4458-b6f1-6ad72a58d16c_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Snoopy entre flores 🌼",
        "medidas": "2.4 × 3.5 cm",
        "imagen": "Fotos/Pedido 9-26/3284c007-9606-435c-8151-45288f076fa2_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Snoopy en otoño 🍂",
        "medidas": "2.6 × 3.1 cm",
        "imagen": "Fotos/Pedido 9-26/d1141d5a-6f13-43ad-bbaf-6408068c4890_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      }
    ],
    "precioPack": 10
  },
  {
    "nombre": "Spider-Man versión mini 🕷️",
    "categoria": "Películas",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/7885f7b0a8814102bca606b4275aee8b-goods.avif",
    "descripcion": "Un gran poder también viene en tamaño pequeño. 🕸️",
    "alias": "spiderman chibi, mascara spiderman, peter parker mini, spider man pequeño, chibi spider man",
    "piezas": [
      {
        "nombre": "Spider-Man Chibi 🕷️",
        "medidas": "3 × 4.1 cm",
        "imagen": "Fotos/Pedido 9-26/Spider_Man_Chibi.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Máscara de Spider-Man 🕸️",
        "medidas": "3.4 × 3.4 cm",
        "imagen": "Fotos/Pedido 9-26/Spider_Man_Mascara.avif",
        "cantidad": 0,
        "precio": 2
      }
    ],
    "precioPack": 3.5
  },
  {
    "nombre": "Hunter x Hunter · chibi ⚡",
    "categoria": "Anime",
    "precio": 2.5,
    "cantidad": 1,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/c62c4ae2-77a5-466c-8a51-c797b1433ede.avif",
    "descripcion": "Cazadores, poderes y un payaso que nadie entiende. 🃏",
    "alias": "hunter x hunter, hxh, killua zoldyck, gon freecss, hisoka morow, chrollo lucilfer, kurapika, hunter exam, hunter x hunter en version chibi",
    "piezas": [
      {
        "nombre": "Killua Zoldyck ⚡",
        "medidas": "2.7 × 3.2 cm",
        "imagen": "Fotos/Pedido 9-26/Killua_Zoldyck.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Gon Freecss 🎣",
        "medidas": "2.6 × 3.2 cm",
        "imagen": "Fotos/Pedido 9-26/Gon_Freecss.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Hisoka Morow 🃏",
        "medidas": "2.6 × 3.2 cm",
        "imagen": "Fotos/Pedido 9-26/Hisoka_Morow.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Chrollo Lucilfer 📖",
        "medidas": "2.7 × 3.3 cm",
        "imagen": "Fotos/Pedido 9-26/Chrollo_Lucilfer.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Kurapika ⛓️",
        "medidas": "2.7 × 3.3 cm",
        "imagen": "Fotos/Pedido 9-26/Kurapika.avif",
        "cantidad": 1,
        "precio": 2.5
      }
    ],
    "precioPack": 10
  },
  {
    "nombre": "Programmer & Developer 💻",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/63c7f01649454d938fb796622959bf03-goods.avif",
    "descripcion": "Dos formas de decir que los bugs son parte del sueldo. 🐛",
    "alias": "programmer, developer, programador, desarrollador, programmer developer pin, dev code, programmer developer en modo codigo",
    "piezas": [
      {
        "nombre": "Developer 🧑‍💻",
        "medidas": "3 × 0.9 cm",
        "imagen": "Fotos/Pedido 9-26/c62adea5-6dee-44ed-a752-31394d09b7a2_converted.avif",
        "cantidad": 0,
        "precio": 2.25
      },
      {
        "nombre": "Programmer 👨‍💻",
        "medidas": "3 × 0.8 cm",
        "imagen": "Fotos/Pedido 9-26/c042cf06-ce4c-41f2-b1ca-47547bd082eb_converted.avif",
        "cantidad": 0,
        "precio": 2.25
      }
    ],
    "precioPack": 4
  },
  {
    "nombre": "Snoopy entre nieve y Navidad 🎄",
    "categoria": "Series",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/563c24d3bc7743a5835af6bff3e0667a-goods.avif",
    "descripcion": "Gorrito puesto y modo diciembre activado. ❄️",
    "alias": "snoopy nieve, snoopy navidad nieve, snoopy arbol navideño, snoopy gorro santa, peanuts christmas, snoopy calcetin navideño",
    "piezas": [
      {
        "nombre": "Snoopy en la nieve ❄️",
        "medidas": "3 × 2.5 cm",
        "imagen": "Fotos/Pedido 9-26/fe35c377-91f5-49f5-9bb5-b00298829caa_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Snoopy con árbol de Navidad 🎄",
        "medidas": "2.9 × 2.5 cm",
        "imagen": "Fotos/Pedido 9-26/19c03b3e-22d2-4060-94ea-58ab3b2842d4_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Snoopy con gorro de Santa 🎅",
        "medidas": "2 × 3 cm",
        "imagen": "Fotos/Pedido 9-26/168a8693-2546-4021-b48d-106e15ddedc7_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Snoopy en calcetín navideño 🧦",
        "medidas": "2.6 × 2.9 cm",
        "imagen": "Fotos/Pedido 9-26/8b9188ad-4a8a-459d-9e6b-ad8b2918d81f_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      }
    ]
  },
  {
    "nombre": "Snoopy en modo Halloween 🎃",
    "categoria": "Series",
    "precio": 2.5,
    "cantidad": 1,
    "broche": true,
    "medidas": "2.5 × 2.9 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/afbf78405ff24f49986644329ac0aeea-goods.avif",
    "descripcion": "Calabazas, disfraces y Snoopy en modo spooky. 👻",
    "alias": "snoopy halloween, snoopy spooky, snoopy momia, snoopy vampiro, snoopy fantasma, snoopy calabaza, gran calabaza snoopy, snoopy brujo",
    "piezas": [
      {
        "nombre": "Snoopy momia 🧻",
        "medidas": "2.5 × 2.9 cm",
        "imagen": "Fotos/Pedido 9-26/dfa51db6-b9c7-4bf8-a143-3ca163a5af36_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Snoopy vampiro 🧛",
        "medidas": "2.5 × 2.9 cm",
        "imagen": "Fotos/Pedido 9-26/7a496d65-6dc3-4210-ab9c-4bcadacd8bf4_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Snoopy fantasma 👻",
        "medidas": "2.5 × 2.9 cm",
        "imagen": "Fotos/Pedido 9-26/a80d649f-8742-43d7-913c-31e21f9f9bd2_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Snoopy con calabaza 🎃",
        "medidas": "2.5 × 2.9 cm",
        "imagen": "Fotos/Pedido 9-26/11729b3a-eeef-42f3-ab6b-3df7fa45e65f_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Snoopy y la gran calabaza 🍬",
        "medidas": "2.5 × 2.9 cm",
        "imagen": "Fotos/Pedido 9-26/d1ef714c-ee55-41c8-86e9-92a39d472654_converted.avif",
        "cantidad": 1,
        "precio": 2.5
      },
      {
        "nombre": "Snoopy brujo 🧙",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/b3ae8f93-3a55-44ea-b6ca-b38a46dc3031_converted.avif",
        "cantidad": 0,
        "precio": 2.5
      }
    ],
    "precioPack": 12
  },
  {
    "nombre": "Bombardero furtivo ✈️",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "3 × 2.2 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/fe46f6c2-791c-4799-813c-7b04068a9114.avif",
    "descripcion": "Tan sigiloso que ni el radar se enteró de que pasó. 📡",
    "alias": "stealth bomber, b2 spirit, bombardero b2, avion invisible, radar furtivo"
  },
  {
    "nombre": "Sans 💀",
    "categoria": "Juegos",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.2 x 2.9 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/a86dd77c5518a7f8c024707abcba832c.avif",
    "descripcion": "Experto en chistes malos de huesos y en darte un mal rato. 🦴",
    "alias": "sans undertale, undertale skeleton, sans huesos, papyrus hermano, sans esqueleto"
  },
  {
    "nombre": "Shmebulock 🥤",
    "categoria": "Series",
    "precio": 2.25,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.5 x 3.0 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/8d6d4e97-bc31-4d64-84b6-9e710174893f.avif",
    "descripcion": "Solo dice su nombre, pero cae bien igual. 🌲",
    "alias": "shmebulock, shmebulock soda, shmebulock gravity falls, personaje shmebulock"
  },
  {
    "nombre": "Gnomo🌈",
    "categoria": "Series",
    "precio": 2.25,
    "cantidad": 1,
    "broche": true,
    "medidas": "3.3 x 3.5 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/e9ee7a51-d5ee-486f-9610-e4a3548956fd.avif",
    "descripcion": "El único gnomo con arcoíris de fábrica. 🌲",
    "alias": "vomito arcoiris, rainbow vomit, gnomo arcoiris, unicorn rainbow puke, criatura arcoiris gravity falls"
  },
  {
    "nombre": "Garfield 🍕",
    "categoria": "Series",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.5 x 1.9 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/badefcb9-ce29-4fe8-911f-81c7a39fcf7f.avif",
    "descripcion": "El maestro de la pereza y enemigo natural de los lunes. 🛋️",
    "alias": "garfield, lasaña garfield, odie, odio los lunes, garfield lasagna"
  },
  {
    "nombre": "Michi Sincero 😼",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.0 x 2.5 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/d7775be7-3ee4-4ab2-8cbf-5a37780fdef8.avif",
    "descripcion": "Sinceridad ante todo. Tu excusa oficial para cualquier evento social. ⏳",
    "alias": "michi sincero, respuesta sin filtro, excusa oficial, sinceridad brutal, michi directo"
  },
  {
    "nombre": "Mordecai 🐦",
    "categoria": "Series",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.03 x 3.05 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/af084586-ec0a-41aa-bd3e-0eaa0edb0f85.avif",
    "descripcion": "¡Ooooooh! El maestro indiscutible de esquivar responsabilidades en el parque. 🎮",
    "alias": "mordecai, regular show, un show mas, mordecai blue jay, rigby, parque regular show"
  },
  {
    "nombre": "Localhost 127.0.0.1 🏠",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.56 x 1.78 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/abd6e09a-8dac-43b0-86c6-24ff1dd8d1eb.avif",
    "descripcion": "No hay lugar como 127.0.0.1: hogar dulce hogar. 💻",
    "alias": "127.0.0.1, loopback ip, direccion loopback, ip localhost, localhost 127 0 0 1"
  },
  {
    "nombre": "Pickle Rick 🥒",
    "categoria": "Series",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "1.5 x 4 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/2d0392d667b3425682473ca0e5a25f8d-goods.avif",
    "descripcion": "Todo sea por no ir a terapia familiar. 🧪",
    "alias": "pickle rick, rick pepinillo, rick encurtido, rick raton, rick and morty pickle"
  },
  {
    "nombre": "Logo de Zelda 🗡️",
    "categoria": "Juegos",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.1 x 5 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/b0c996d0-64b9-4f13-81c1-c1a5ba423139.avif",
    "descripcion": "La Espada Maestra lista para tu próxima aventura por Hyrule. 🛡️",
    "alias": "logo zelda, insignia zelda, emblema hyrule, escudo legend of zelda, zelda logo"
  },
  {
    "nombre": "Logo MTV Retro 🎸",
    "categoria": "Música",
    "precio": 2.25,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.4 x 3.1 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/59c99e81a61c42d8859993a25438627b-goods.avif",
    "descripcion": "Puro rock y nostalgia de cuando MTV sí pasaba música. 📺",
    "alias": "mtv, mtv logo, music television, mtv retro, vintage mtv"
  },
  {
    "nombre": "Barra de Vida 🎮",
    "categoria": "Juegos",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.2 x 1.1 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/f02a31e2-788f-423e-a645-db173d7398a5.avif",
    "descripcion": "A medio corazón del Game Over. 👾",
    "alias": "health bar, barra de vida videojuego, game over, hp gauge, vida pixelada, indicador salud gamer"
  },
  {
    "nombre": "Sinsajo 🏹",
    "categoria": "Películas",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "4.8 x 4.1 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/646cbb9f-451c-4a73-b10d-835ee0239d48.avif",
    "descripcion": "Que la suerte esté de tu lado (en sus tres tonos). 🏹",
    "alias": "mockingjay, sinsajo, hunger games, juegos del hambre, katniss simbolo rebelion, sinsajo dorado plateado cobrizo",
    "piezas": [
      {
        "nombre": "Dorado",
        "medidas": "4.8 x 4.1 cm",
        "imagen": "Fotos/Pedido 9-26/c5497983-20db-4017-ab85-09730c8a8e09.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Plateado",
        "medidas": "4.8 x 4.1 cm",
        "imagen": "Fotos/Pedido 9-26/9a031235-a97b-46f2-8e2f-3c63794c90d2.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Cobrizo",
        "medidas": "4.8 x 4.1 cm",
        "imagen": "Fotos/Pedido 9-26/0c39eb33-251c-46b2-aecd-4b7b43c1f636.avif",
        "cantidad": 0,
        "precio": 2.5
      }
    ],
    "precioPack": 6.5
  },
  {
    "nombre": "Umbrella Corporation ☂️",
    "categoria": "Juegos",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.4 x 2.4 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/40193794-9360-41b4-bbb3-4fbcd87f9dff.avif",
    "descripcion": "Farmacéutica confiable… casi nunca. 🧟‍♂️",
    "alias": "umbrella corporation, resident evil, raccoon city, virus t, corporacion umbrella, biohazard"
  },
  {
    "nombre": "Leorio 💼",
    "categoria": "Anime",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "1.78 x 3.56 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/1468029d-9ae0-45f3-a72c-fb88a6dc9b3e.avif",
    "descripcion": "Futuro doctor que te factura hasta el saludo. 💴",
    "alias": "leorio paradinight, leorio hunter x hunter, leorio doctor, hxh leorio"
  },
  {
    "nombre": "Logo Hunter x Hunter ✖️",
    "categoria": "Anime",
    "precio": 2.25,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.05 x 1.27 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/e1640853-94d6-4d78-aaf2-350eb4cc1ad9.avif",
    "descripcion": "Para los que dicen que sí pasan el examen. 🎒",
    "alias": "hxh insignia, hunter exam emblem, logo cazadores, hunter x hunter symbol"
  },
  {
    "nombre": "Suero de cafeína ☕",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.2 x 3.2 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/214f95f4a34c4a64a5cc6bd1dab9a7e2-goods.avif",
    "descripcion": "Dosis intravenosa de cafeína para aguantar la semana. 💉",
    "alias": "suero cafeina, cafeina intravenosa, caffeine serum, coffee iv, dosis energia, gotero cafeina"
  },
  {
    "nombre": "Modo social: batería limitada 🔋",
    "categoria": "Otros",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/d8a1a52d-004f-4855-b3a9-9c5c1c103555.avif",
    "descripcion": "Desliza el rayito y avisa si hoy no se habla. 🔋",
    "alias": "bateria social, social battery, energia social, modo no molestar, bateria blanca negra, social energy",
    "piezas": [
      {
        "nombre": "Batería social blanca",
        "medidas": "2 × 5 cm",
        "imagen": "Fotos/Pedido 9-26/e3f115d5-e6de-4bac-8194-8d3f8d0c62e7.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Batería social negra",
        "medidas": "2 × 5 cm",
        "imagen": "Fotos/Pedido 9-26/07a8bef3-8129-43d0-87c6-379745714250.avif",
        "cantidad": 0,
        "precio": 2.5
      }
    ],
    "precioPack": 4.5
  },
  {
    "nombre": "Humor electrizante ⚡",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/995eb95672e34a5a85843ce471306e2b-goods.avif",
    "descripcion": "Entre resistencias y dilemas lógicos, el humor viene conectado. ⚡",
    "alias": "resistencia electrica, circuito electronico, ohmios, resistors, humor electronico, circuit joke",
    "piezas": [
      {
        "nombre": "Resistencia",
        "medidas": "2.2 × 3.0 cm",
        "imagen": "Fotos/Pedido 9-26/fea0201fb75e4eef84d194a6ae1f9b60-goods.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Circuito",
        "medidas": "1.8 × 3.0 cm",
        "imagen": "Fotos/Pedido 9-26/995eb95672e34a5a85843ce471306e2b-goodas.avif",
        "cantidad": 0,
        "precio": 2
      }
    ],
    "precioPack": 3.5
  },
  {
    "nombre": "Escudos de Hogwarts 🪄",
    "categoria": "Películas",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/1bc09389-4390-4553-b679-6f3f14ec81a1.avif",
    "descripcion": "Tu casa, tus colores y un poquito de magia para llevar. 🪄",
    "alias": "casas hogwarts, gryffindor, hufflepuff, slytherin, ravenclaw, escudos casas magia, emblemas hogwarts",
    "piezas": [
      {
        "nombre": "Gryffindor",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/8095dd72-b4fa-4d3a-9a98-fe1301a62fbb.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Hufflepuff",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/23b7d8db-c055-418b-b6dd-ffc3e4878ae4.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Slytherin",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/206139ad-9d95-4e73-83dc-c6ff6a2bdc73.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Ravenclaw",
        "medidas": "4.4 × 3.4 cm",
        "imagen": "Fotos/Pedido 9-26/a1f00556-0f40-435d-8828-85abe8cf185c.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Hogwarts",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/ea24a7f2-e0b2-4840-af59-9105f67a4425.avif",
        "cantidad": 0,
        "precio": 2.5
      }
    ],
    "precioPack": 10
  },
  {
    "nombre": "Confía en mí, soy ingeniero 🛠️",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.29 × 3.05 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/f3b29b3a26360cd64367e98e880e2c5a.avif",
    "descripcion": "No sé qué pasó, pero seguro lo arreglo. 🔧",
    "alias": "confia en mi soy ingeniero, ingeniero, engineer trust me, arreglo tecnico, ingenieria humor"
  },
  {
    "nombre": "Fluffy: guardián de tres cabezas 🐶",
    "categoria": "Películas",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.8 × 3.4 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/1790d274113040888233d6ff0124a008-goods.avif",
    "descripcion": "Tres cabezas de guardia… y se duerme con flauta. 🎶",
    "alias": "fluffy cerbero, perro tres cabezas, three headed dog, guardian de piedra, flauta de hagrid"
  },
  {
    "nombre": "Gatito Huh? ❓",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.5 × 2.3 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/f4bc3192-1568-4ed5-9ae9-a0a83011d55c.avif",
    "descripcion": "Tu cara exacta cuando te vuelven a explicar. ❓",
    "alias": "huh cat, gatito huh, expresion huh, cara de confusion, que acabo de escuchar"
  },
  {
    "nombre": "Perry el ornitorrinco 🕵️",
    "categoria": "Series",
    "precio": 2,
    "cantidad": 1,
    "broche": true,
    "medidas": "2.3 × 3.2 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/1a06d7b9-815b-40ca-bb18-badca908dbd8.avif",
    "descripcion": "Sin sombrero no levanta ni una sospecha. 👀",
    "alias": "ornitorrinco sin sombrero, platypus casual, perry sin disfraz, phineas ferb ornitorrinco"
  },
  {
    "nombre": "Michael Jackson 🕺",
    "categoria": "Música",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "4.5 × 2.7 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/e74df6b8-9116-41b0-8dac-cb613e93df95.avif",
    "descripcion": "Sombrero puesto, moonwalk listo y nadie le llega. 🕺",
    "alias": "michael jackson, mj, king of pop, moonwalk, thriller, guante blanco, sombrero fedora, m.j"
  },
  {
    "nombre": "Los 4 Fantásticos 4️⃣",
    "categoria": "Películas",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "3 × 3 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/0c5a9dd2-1902-4f13-af39-b47b09b11720.avif",
    "descripcion": "Familia disfuncional, pero con superpoderes. 💙",
    "alias": "fantastic four, los cuatro fantasticos, mr fantastic, mujer invisible, antorcha humana, la cosa, familia richards"
  },
  {
    "nombre": "Escuela Xavier de X-Men 🧬",
    "categoria": "Películas",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "4 × 2.3 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/f4207880-85ae-462b-b3a2-b510449181a9.avif",
    "descripcion": "Primer día de clases… sin romper la mansión. 🧬",
    "alias": "escuela xavier, xavier institute, x men, charles xavier, academia mutantes, mansion xavier"
  },
  {
    "nombre": "Hora de Aventura: la pandilla ⚔️",
    "categoria": "Series",
    "precio": 2,
    "cantidad": 2,
    "broche": true,
    "medidas": "Marceline con bajo: 2.9 × 3.5 cm Pandilla reunida: 3.7 × 3.1 cm Marceline y Dulce Princesa: 3.2 × 2.9 cm Finn y Jake sentados: 3.6 × 3.2 cm Finn, Jake y BMO apilados: 1.8 × 3.3 cm BMO con sombrero café: 2.7 × 3.6 cm BMO con sombrero blanco: 2.4 × 3.3 cm Finn y Jake de aventuras: 3.1 × 3.7 cm BMO con flores: 3.1 × 3.4 cm Finn de pie: 2.8 × 3.6 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/8aa160e8478847978b56cdf7b15ebf79-goods.avif",
    "descripcion": "Cualquier día normal se vuelve una aventura en Ooo. 🗡️",
    "alias": "hora de aventura, adventure time, finn jake bmo, marceline, dulce princesa, arcoiris, tierra de ooo, torre de amigos",
    "piezas": [
      {
        "nombre": "Finn, Jake y Arcoíris 🌈",
        "medidas": "2.9 × 3.5 cm",
        "imagen": "Fotos/Pedido 9-26/5bca4afe-7ab0-4237-8253-4acdeaf6b16d_converted.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Marceline rockera 🎸",
        "medidas": "3.7 × 3.1 cm",
        "imagen": "Fotos/Pedido 9-26/b6df8734-ee65-48da-ae1d-e779cda4e752_converted.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Marceline y Dulce Princesa 💞",
        "medidas": "3.2 × 2.9 cm",
        "imagen": "Fotos/Pedido 9-26/5c225a6d-84e0-4d83-9dc4-ac840ea4a853_converted.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Finn y Jake descansando 😎",
        "medidas": "3.6 × 3.2 cm",
        "imagen": "Fotos/Pedido 9-26/4d0c450d-e22c-4151-b717-1c6fe4231304_converted.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Finn y Jake: lluvia de billetes 💸",
        "medidas": "1.8 × 3.3 cm",
        "imagen": "Fotos/Pedido 9-26/b0968eff-15d9-427b-95e4-16d26c2a7076_converted.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "BMO vaquero 🤠",
        "medidas": "2.7 × 3.6 cm",
        "imagen": "Fotos/Pedido 9-26/2d55fabb-3093-4d28-b39f-ea92cacba54d_converted.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Finn, Jake y BMO: torre de amigos 🐶",
        "medidas": "2.4 × 3.3 cm",
        "imagen": "Fotos/Pedido 9-26/c1ced3e4-fb57-4efa-85b0-d80de10a56a2_converted.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "BMO del Viejo Oeste ⭐",
        "medidas": "3.1 × 3.7 cm",
        "imagen": "Fotos/Pedido 9-26/8551901b-d512-4539-8dc6-cf23af5912a3_converted.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "BMO terrario 🌿",
        "medidas": "3.1 × 3.4 cm",
        "imagen": "Fotos/Pedido 9-26/20303920-676a-4ddc-84e0-4535db1cd862_converted.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Finn en pose heroica 💪",
        "medidas": "2.8 × 3.6 cm",
        "imagen": "Fotos/Pedido 9-26/26b5bff0-77cc-4f4a-aae3-54ae73f80374_converted.avif",
        "cantidad": 1,
        "precio": 2
      }
    ],
    "precioPack": 15
  },
  {
    "nombre": "Hello Kitty · colección x5 🎀",
    "categoria": "Series",
    "precio": 2,
    "cantidad": 2,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/0053833e-1a2c-46de-87bc-795baa9b1c09.avif",
    "descripcion": "Lacitos, flores y ternura en modo múltiple. 🎀",
    "alias": "hello kitty, kitty hawaiana, kitty flor roja, kitty clasica, kitty descansando, sanrio bow, hello kitty five charms, hello kitty y sus cinco encantos",
    "piezas": [
      {
        "nombre": "Hello Kitty hawaiana 🌺",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/Hello_Kitty_Hawaiana.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Hello Kitty con florecita 🌸",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/Hello_Kitty_Flor.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Hello Kitty con flor roja 🌷",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/Hello_Kitty_Flor_Rosa.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Hello Kitty clásica 🎀",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/Hello_Kitty_Rostro.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Hello Kitty descansando 💗",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/Hello_Kitty_Sentada.avif",
        "cantidad": 0,
        "precio": 2
      }
    ],
    "precioPack": 8
  },
  {
    "nombre": "Snoopy en modo Navidad🎄",
    "categoria": "Series",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "Corona: 3.1 × 3 cm Trineo: 3.2 × 3 cm Saco de regalos: 2.5 × 3 cm Árbol y regalos: 2.9 × 3 cm Árbol con adornos colgantes: 2.9 × 3.3 cm Con pajaritos: 2.3 × 3.2 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/1676d58939114fe7a4e640036d295326-goods.avif",
    "descripcion": "Entre regalos y gorritos, Snoopy ya anda en modo navideño. 🎄🐾",
    "alias": "snoopy navidad, snoopy corona, snoopy trineo, snoopy saco regalos, snoopy arbol navidad, snoopy pajaritos",
    "piezas": [
      {
        "nombre": "Corona",
        "medidas": "3.1 × 3 cm",
        "imagen": "Fotos/Pedido 9-26/c4f9547e-858d-4995-bb10-80df8c98cc9a_converted.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Trineo",
        "medidas": "3.2 × 3 cm",
        "imagen": "Fotos/Pedido 9-26/0082a530-f9ad-4a34-a846-a584bd4c7cbb_converted.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Saco de regalos",
        "medidas": "2.5 × 3 cm",
        "imagen": "Fotos/Pedido 9-26/3f2a5bd0-b491-46fb-a0f8-57eaa713e287_converted.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Árbol y regalos",
        "medidas": "2.9 × 3 cm",
        "imagen": "Fotos/Pedido 9-26/9cbfbf32-60b1-485c-ad4f-1953a7294a5f_converted.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Árbol con adornos colgantes",
        "medidas": "2.9 × 3.3 cm",
        "imagen": "Fotos/Pedido 9-26/c0ce4cab-c78d-4823-96b2-5370950d6cea_converted.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Con pajaritos",
        "medidas": "2.3 × 3.2 cm",
        "imagen": "Fotos/Pedido 9-26/3e5c163e-47c6-48b6-9580-52a735c9adf2_converted.avif",
        "cantidad": 0,
        "precio": 2
      }
    ],
    "precioPack": 10
  },
  {
    "nombre": "Rápidos y Furiosos · cuarteto 🏎️",
    "categoria": "Películas",
    "precio": 2.25,
    "cantidad": 5,
    "broche": true,
    "medidas": "Mazda RX-7: 3.3 × 1.9 cm Toyota Supra: 3.5 × 1.8 cm Mitsubishi Eclipse: 3.7 × 2 cm Nissan Skyline GT-R R34: 3.8 × 1.8 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/fc720990-0c81-4968-90d0-6cb6f46b1e06.avif",
    "descripcion": "Cuarto de milla, drift y pura excusa para la familia. 🏎️",
    "alias": "fast furious, rapidos y furiosos, mazda rx7, toyota supra, mitsubishi eclipse, nissan skyline r34, brian oconnor, dom toretto, cuarteto de rapidos y furiosos",
    "piezas": [
      {
        "nombre": "Mazda RX-7",
        "medidas": "3.3 × 1.9 cm",
        "imagen": "Fotos/Pedido 9-26/c3f86472-957f-4bb4-ae4a-f1649f45e264_converted.avif",
        "cantidad": 1,
        "precio": 2.25
      },
      {
        "nombre": "Toyota Supra",
        "medidas": "3.5 × 1.8 cm",
        "imagen": "Fotos/Pedido 9-26/ac619d26-038e-49e5-9246-0baa9b8ae963_converted.avif",
        "cantidad": 2,
        "precio": 2.25
      },
      {
        "nombre": "Mitsubishi Eclipse",
        "medidas": "3.7 × 2 cm",
        "imagen": "Fotos/Pedido 9-26/d1e672d2-c478-4f98-b900-a0707c91f449_converted.avif",
        "cantidad": 1,
        "precio": 2.25
      },
      {
        "nombre": "Nissan Skyline GT-R R34",
        "medidas": "3.8 × 1.8 cm",
        "imagen": "Fotos/Pedido 9-26/5238a584-1fea-4a85-8171-191ab011674f_converted.avif",
        "cantidad": 1,
        "precio": 2.25
      }
    ],
    "precioPack": 8
  },
  {
    "nombre": "Pack de 3 pines de Spider-Man 🕷️",
    "categoria": "Películas",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "Peter 1: 2.8 × 3.6 cm Peter 2: 4.1 × 3 cm Peter 3: 3.2 × 2.7 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/5bf81a60d411442cb720f9568baddfc6-goods.avif",
    "descripcion": "Tu vecino arácnido de confianza, por triplicado. 🕷️",
    "alias": "spiderman peter uno dos tres, peter 1 peter 2 peter 3, tobey maguire, andrew garfield, tom holland, no way home, spiderman trio",
    "piezas": [
      {
        "nombre": "Peter 1",
        "medidas": "2.8 × 3.6 cm",
        "imagen": "Fotos/Pedido 9-26/download_converted.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Peter 2",
        "medidas": "4.1 × 3 cm",
        "imagen": "Fotos/Pedido 9-26/download (1)_converted.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Peter 3",
        "medidas": "3.2 × 2.7 cm",
        "imagen": "Fotos/Pedido 9-26/download (2)_converted.avif",
        "cantidad": 0,
        "precio": 2
      }
    ],
    "precioPack": 5
  },
  {
    "nombre": "JoJo's Bizarre Adventure ⭐",
    "categoria": "Anime",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/a80eae66a39d47009039242b928632e8-goods.avif",
    "descripcion": "Seis formas de decir: ¿eso es una referencia a JoJo’s? ⭐",
    "alias": "jojos bizarre adventure, jojo, bruno bucciarati, to be continued, ゴゴゴ, josuke higashikata, jojo reference, joestar",
    "piezas": [
      {
        "nombre": "Bruno Bucciarati 🤐",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/a9146228-36d2-4f7f-a03c-d289c81845ab_converted.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "To Be Continued ⏪",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/d494a3ff-e2fa-4bf0-9278-261748f4d58e_converted.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "ゴゴゴ (JoJo) 💥",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/f9f25231-0577-4e66-9c1d-bc3cb5a684e5_converted.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Is That a JoJo Reference? ⭐",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/dc9a558b-a42c-49cc-8933-920c8eee3fe9_converted.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Josuke Higashikata 💜",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/e9fb358e-f9a9-493c-afd6-d735a191dc3e_converted.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Emblema azul de JoJo 💙",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/6f551e9a-b29e-4de2-94fa-4a05554ae549_converted.avif",
        "cantidad": 0,
        "precio": 2
      }
    ],
    "precioPack": 10
  },
  {
    "nombre": "Diario 3 · Gravity Falls 📓",
    "categoria": "Series",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.3 × 3.2 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/7470710d7deb468db6e5f75384828d81-goods.avif",
    "descripcion": "Todos los secretos del pueblo que nadie debería leer. 📖",
    "alias": "diario 3, journal 3, gravity falls journal, stanford pines, ford pines, secretos gravity falls, diario 3 de gravity falls"
  },
  {
    "nombre": "Pato 🐷",
    "categoria": "Series",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.3 × 3.2 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/a9eff318fb304dcf8425dd911da3f74a-goods.avif",
    "descripcion": "El cerdito de Mabel, más estable que medio pueblo. 🐷",
    "alias": "waddles, pato cerdito mabel, cerdito de gravity falls, mabel pig, gravity falls pig"
  },
  {
    "nombre": "Ajolotes con hamburguesa 🍔",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "Ajolote izquierdo: 3 × 3.2 cm Ajolote derecho: 3.2 × 3 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/79ddbf43-dcda-4110-a007-0165a7450c38.avif",
    "descripcion": "Compañeros de antojo sin culpa. 🍔",
    "alias": "ajolote hamburguesa, axolotl burger, ajolote atorado, ajolote degustador, ajolotes comida, duo de ajolotes devorando hamburguesas",
    "piezas": [
      {
        "nombre": "Ajolote atorado",
        "medidas": "3 × 3.2 cm",
        "imagen": "Fotos/Pedido 9-26/e0d6c3ff-d9f2-4a25-b739-87d50dc1427e.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Ajolote degustador",
        "medidas": "3.2 × 3 cm",
        "imagen": "Fotos/Pedido 9-26/2dfbd310-7d5f-47ec-a0f7-271f3aea8ae7.avif",
        "cantidad": 0,
        "precio": 2.5
      }
    ],
    "precioPack": 4
  },
  {
    "nombre": "Marceline 🦇",
    "categoria": "Series",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "3.05 × 2.79 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/sts3awk3n2hnuhtllczo.avif",
    "descripcion": "Flotando chill con su bajo/hacha. 🎸",
    "alias": "marceline, reina vampira, marceline bajo hacha, bass axe, vampire queen, bajo de marceline"
  },
  {
    "nombre": "Fireboy & Watergirl 🔥💧",
    "categoria": "Juegos",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.2 × 3.3 cm y 1.9 × 3.2 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/7acd180e60a3485198feaff12e3eee47-goods.avif",
    "descripcion": "Compañeros de aventuras entre trampas y templos. 🔥💧",
    "alias": "fireboy, watergirl, fireboy and watergirl, juego fuego agua, forest temple, templo elemental, puzzle plataforma",
    "piezas": [
      {
        "nombre": "Fireboy",
        "medidas": "2.2 × 3.3 cm",
        "imagen": "Fotos/Pedido 9-26/ecbebb8a-da76-41e6-85f2-bcca18b3eb40.avif",
        "cantidad": 0,
        "precio": 2
      },
      {
        "nombre": "Watergirl",
        "medidas": "1.9 × 3.2 cm",
        "imagen": "Fotos/Pedido 9-26/cf8a9d53-a38e-4de1-9569-1040d283b283.avif",
        "cantidad": 0,
        "precio": 2
      }
    ],
    "precioPack": 3.5
  },
  {
    "nombre": "Triángulo Rectángulo 📐",
    "categoria": "Otros",
    "precio": 2,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.8 × 3 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/uxqze3s8bz6f4ijam196.avif",
    "descripcion": "Un triangulito con la fórmula de Pitágoras. 📐",
    "alias": "teorema de pitagoras, hipotenusa, catetos, a2 mas b2, triangulo rectangulo, formula pitagorica"
  },
  {
    "nombre": "Vicks VapoRub 🧴",
    "categoria": "Otros",
    "precio": 2.25,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.4 × 3.2 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/ed3de3f7b64c4c68a15e0093bd07efe8-goods.avif",
    "descripcion": "La receta médica oficial de toda abuela. ❤️‍🩹",
    "alias": "vicks vaporub, vic vaporub, vapo rub, unguento mentolado, pomada mentol, remedio pecho"
  },
  {
    "nombre": "Frutas del Diablo 🍈",
    "categoria": "Anime",
    "precio": 3,
    "cantidad": 0,
    "broche": true,
    "medidas": "Mera Mera no Mi: 3 × 4.2 cm Gomu Gomu no Mi: 3.1 × 3.8 cm Ope Ope no Mi: 3.1 × 3.9 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/e2814113eec54cb3a102fc22053137ab-goods.avif",
    "descripcion": "Poderes increíbles, pero olvídate de volver a nadar. 🌊",
    "alias": "akuma no mi, devil fruits, frutas del diablo, mera mera no mi, gomu gomu no mi, ope ope no mi",
    "piezas": [
      {
        "nombre": "Mera Mera no Mi",
        "medidas": "3 × 4.2 cm",
        "imagen": "Fotos/Pedido 9-26/1d17e93b2c604783acead727986028cc-goods.avif",
        "cantidad": 0,
        "precio": 3
      },
      {
        "nombre": "Gomu Gomu no Mi",
        "medidas": "3.1 × 3.8 cm",
        "imagen": "Fotos/Pedido 9-26/9235c2ab8c254c969ba6676b0680946e-goods.avif",
        "cantidad": 0,
        "precio": 3
      },
      {
        "nombre": "Ope Ope no Mi",
        "medidas": "3.1 × 3.9 cm",
        "imagen": "Fotos/Pedido 9-26/1d2bf850b9254293b0ac178d6f0592db-goods.avif",
        "cantidad": 0,
        "precio": 3
      }
    ],
    "precioPack": 7.5
  },
  {
    "nombre": "Going Merry & Thousand Sunny ⛵",
    "categoria": "Anime",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "Going Merry: 3.4 × 3.1 cm Thousand Sunny: 3.4 × 3.2 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/81131f68adfe4a0d95966f52f60c06d9-goods.avif",
    "descripcion": "Dos barcos, una tripulación y un sueño gigante. 🌊",
    "alias": "going merry, thousand sunny, barcos de one piece, barco de luffy, sunny ship, merry ship, thousand sunny ship",
    "piezas": [
      {
        "nombre": "Going Merry",
        "medidas": "3.4 × 3.1 cm",
        "imagen": "Fotos/Pedido 9-26/756dca3c-c07b-4cdd-b495-e99472f6ce66.avif",
        "cantidad": 0,
        "precio": 2.5
      },
      {
        "nombre": "Thousand Sunny",
        "medidas": "3.4 × 3.2 cm",
        "imagen": "Fotos/Pedido 9-26/8303af46-eb4f-4292-800b-0706c32c782f.avif",
        "cantidad": 0,
        "precio": 2.5
      }
    ]
  },
  {
    "nombre": "Medusas 🪼",
    "categoria": "Series",
    "precio": 2,
    "cantidad": 1,
    "broche": true,
    "medidas": "2.5 × 2.8 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/499796e2-064d-44e5-8e17-5ac777a9a993.avif",
    "descripcion": "Flotando por los campos de medusas de Fondo de Bikini. 🪼",
    "alias": "medusas fondo bikini, jellyfish fields, medusa azul rosa, medusas de bob esponja, jellyfish",
    "piezas": [
      {
        "nombre": "Azúl",
        "medidas": "2.5 × 2.8 cm",
        "imagen": "Fotos/Pedido 9-26/3acf19d1-a7e1-491e-8b16-54d01474e00f.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Rosa",
        "medidas": "2.5 × 2.8 cm",
        "imagen": "Fotos/Pedido 9-26/25aadb21-96dd-427c-b055-be553f3d6ea6.avif",
        "cantidad": 0,
        "precio": 2
      }
    ]
  },
  {
    "nombre": "Kuromi con Baku 💜",
    "categoria": "Series",
    "precio": 2.25,
    "cantidad": 0,
    "broche": true,
    "medidas": "2.8 × 3.2 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/4a32d404b27a491da8a3bed923237ad3-goods.avif",
    "descripcion": "Cara de mala, corazón suave y Baku de escolta. 💜",
    "alias": "kuromi, baku, kuromi sanrio, kuromi lazo negro, kuromi purple, kuromi con baku"
  },
  {
    "nombre": "Chimuelo y Furia Luminosa 🐉",
    "categoria": "Películas",
    "precio": 2.5,
    "cantidad": 0,
    "broche": true,
    "medidas": "4.57 × 3.56 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/21a349ea-6a60-4ca1-b7b5-0de8bb5a754e.avif",
    "descripcion": "Dos dragones con mejor relación que muchos humanos. 🐉",
    "alias": "chimuelo, toothless, furia luminosa, light fury, how to train your dragon, desdentao, dragon blanco negro"
  },
  {
    "nombre": "Oasis 🎸",
    "categoria": "Música",
    "precio": 2,
    "cantidad": 1,
    "broche": true,
    "medidas": "3.56 × 2.03 cm",
    "verMedidas": true,
    "encargo": true,
    "enCamino": false,
    "imagen": "Fotos/Pedido 9-26/6562a222-3451-4fcd-a21f-4387c43e2cfa.avif",
    "descripcion": "Wonderwall en cualquier fogata, quieras o no. 🎸",
    "alias": "oasis, liam gallagher, noel gallagher, wonderwall, britpop, oasis band, rock manchester, oasis uk"
  },
  {
    "nombre": "Pack Gamer · Edición Completa 🎮",
    "categoria": "Packs",
    "precio": 6,
    "cantidad": 1,
    "broche": false,
    "medidas": "Pack de 4 pines",
    "verMedidas": true,
    "encargo": false,
    "enCamino": false,
    "imagen": "Fotos/Packs/pack_08_gamer_completo.jpg",
    "descripcion": "Un poco de aventura, caos y nostalgia en cuatro pines. 🎮",
    "alias": "pack gamer, mario, planta piraña, gta, san andreas, hollow knight, videojuegos",
    "nuevo": true,
    "piezas": [
      {
        "nombre": "Mario mapache",
        "medidas": "3.05 × 3.56 cm",
        "imagen": "Fotos/Pedido 9-26/0691193273f04ed58f48a7cbbe361e93-goods.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Lechuga con mala actitud",
        "medidas": "2 × 3 cm",
        "imagen": "Fotos/Pedido 9-26/dcd64056-7398-4a51-979b-4d66356d36cf.avif",
        "cantidad": 1,
        "precio": 1.5
      },
      {
        "nombre": "Ah shit, here we go again",
        "medidas": "3.2 × 2.4 cm",
        "imagen": "Fotos/Pedido 11-26/a17c5a9b6d084ac28656c96238785532-goods.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Hollow Knight",
        "medidas": "2.8 × 3.2 cm",
        "imagen": "Fotos/Pedido 9-26/25b7eaba-5b71-49ba-adb7-f56f9c33e258_converted.avif",
        "cantidad": 1,
        "precio": 2
      }
    ],
    "precioPack": 7
  },
  {
    "nombre": "Pack Música · Rock & Leyendas 🎸",
    "categoria": "Packs",
    "precio": 9,
    "cantidad": 1,
    "broche": false,
    "medidas": "Pack de 5 pines",
    "verMedidas": true,
    "encargo": false,
    "enCamino": false,
    "imagen": "Fotos/Packs/pack_05_rock_leyendas.jpg",
    "descripcion": "El tiempo pasa, ellos no. 🎸",
    "alias": "pack rock, pack musica, the cure, oasis, soda stereo, muse, motley crue",
    "nuevo": true,
    "piezas": [
      {
        "nombre": "Boys Don't Cry – The Cure",
        "medidas": "3 × 2 cm",
        "imagen": "Fotos/Pedido 11-26/53e63ac7-b0a1-4426-b38b-ae5be45fee52.avif",
        "cantidad": 1,
        "precio": 2.5
      },
      {
        "nombre": "Oasis UK",
        "medidas": "3.56 × 2.03 cm",
        "imagen": "Fotos/Pedido 9-26/6562a222-3451-4fcd-a21f-4387c43e2cfa.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Soda Stereo",
        "medidas": "4.4 × 4.4 cm",
        "imagen": "Fotos/Pedido 11-26/e3465000e716450383a85ba8aaa5b37d-goods.avif",
        "cantidad": 1,
        "precio": 2.5
      },
      {
        "nombre": "Muse",
        "medidas": "3 × 1.2 cm",
        "imagen": "Fotos/Pedido 11-26/4d06da7eda5c474a97b817e68684dc46-goods.avif",
        "cantidad": 1,
        "precio": 2.5
      },
      {
        "nombre": "Mötley Crüe",
        "medidas": "2.79 × 2.29 cm",
        "imagen": "Fotos/Pedido 11-26/75d3390c-c40a-4d98-9bc3-24c3093ff669.avif",
        "cantidad": 1,
        "precio": 2.5
      }
    ],
    "precioPack": 11
  },
  {
    "nombre": "Pack Harry Potter · Hogwarts 🪄",
    "categoria": "Packs",
    "precio": 8.5,
    "cantidad": 1,
    "broche": false,
    "medidas": "Pack de 4 pines",
    "verMedidas": true,
    "encargo": false,
    "enCamino": false,
    "imagen": "Fotos/Packs/pack_02_harry_potter.jpg",
    "descripcion": "Por si tu carta nunca llegó. ⚡",
    "alias": "pack harry potter, hogwarts, ron, hermione, hedwig, happee birthdae",
    "nuevo": true,
    "piezas": [
      {
        "nombre": "Ron Weasley (Hogwarts)",
        "medidas": "1.8 × 4.8 cm",
        "imagen": "Fotos/Pedido 11-26/02_Ron_Weasley.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Harry Potter con Hedwig",
        "medidas": "2.9 × 4.8 cm",
        "imagen": "Fotos/Pedido 11-26/01_Harry_Potter_y_Hedwig.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Hermione Granger (Hogwarts)",
        "medidas": "2.3 × 3.5 cm",
        "imagen": "Fotos/Pedido 11-26/03_Hermione_Granger.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Happee Birthdae Harry",
        "medidas": "4.2 × 4.2 cm",
        "imagen": "Fotos/Pedido 11-26/Chapa de cumpleaños Happee Harry.avif",
        "cantidad": 1,
        "precio": 3
      }
    ],
    "precioPack": 8
  },
  {
    "nombre": "Pack Series & Streaming 📺",
    "categoria": "Packs",
    "precio": 5.5,
    "cantidad": 1,
    "broche": false,
    "medidas": "Pack de 6 pines",
    "verMedidas": true,
    "encargo": false,
    "enCamino": false,
    "imagen": "Fotos/Packs/pack_04_series_streaming.jpg",
    "descripcion": "Cuando hay mil opciones e igual terminas viendo lo de siempre. 📺",
    "alias": "pack series, streaming, rick y morty, south park, gnomo, animacion",
    "nuevo": true,
    "piezas": [
      {
        "nombre": "Rick y Morty (portal)",
        "medidas": "",
        "imagen": "Fotos/Pedido 9-26/Rick_Morty_Portal.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Gnomo arcoíris",
        "medidas": "3.3 x 3.5 cm",
        "imagen": "Fotos/Pedido 9-26/e9ee7a51-d5ee-486f-9610-e4a3548956fd.avif",
        "cantidad": 1,
        "precio": 2.25
      },
      {
        "nombre": "Kyle (South Park)",
        "medidas": "3.0 × 2.4 cm",
        "imagen": "Fotos/Pedido 11-26/Kyle_Broflovski_Pin.avif",
        "cantidad": 1,
        "precio": 0.5
      },
      {
        "nombre": "Kenny (South Park)",
        "medidas": "3.0 × 2.3 cm",
        "imagen": "Fotos/Pedido 11-26/Kenny_McCormick_Pin.avif",
        "cantidad": 1,
        "precio": 0.5
      },
      {
        "nombre": "Stan (South Park)",
        "medidas": "2.9 × 1.9 cm",
        "imagen": "Fotos/Pedido 11-26/Stan_Marsh_Pin.avif",
        "cantidad": 1,
        "precio": 0.5
      },
      {
        "nombre": "Butters (South Park)",
        "medidas": "",
        "imagen": "Fotos/Pedido 11-26/Butters_Stotch_Pin.avif",
        "cantidad": 1,
        "precio": 0.5
      }
    ],
    "precioPack": 5.75
  },
  {
    "nombre": "Pack Anime · Acción ⚔️",
    "categoria": "Packs",
    "precio": 4.5,
    "cantidad": 1,
    "broche": false,
    "medidas": "Pack de 3 pines",
    "verMedidas": true,
    "encargo": false,
    "enCamino": false,
    "imagen": "Fotos/Packs/pack_06_anime_accion.jpg",
    "descripcion": "Para llevar a tu tripulación y al escuadrón contigo. ⚔️",
    "alias": "pack anime, one piece, zoro, sanji, attack on titan, armin, shonen",
    "nuevo": true,
    "piezas": [
      {
        "nombre": "Zoro – One Piece",
        "medidas": "3.7 × 3.3 cm",
        "imagen": "Fotos/Pedido 11-26/04_Zoro.avif",
        "cantidad": 1,
        "precio": 2.25
      },
      {
        "nombre": "Sanji – One Piece",
        "medidas": "3.1 × 3.5 cm",
        "imagen": "Fotos/Pedido 11-26/02_Sanji.avif",
        "cantidad": 1,
        "precio": 2.25
      },
      {
        "nombre": "Armin Arlert – Attack on Titan",
        "medidas": "2.5 × 3.3 cm",
        "imagen": "Fotos/Pedido 11-26/01_Armin_Arlert.avif",
        "cantidad": 1,
        "precio": 2.5
      }
    ],
    "precioPack": 6.5
  },
  {
    "nombre": "Pack Pokémon ⚡",
    "categoria": "Packs",
    "precio": 4,
    "cantidad": 1,
    "broche": false,
    "medidas": "Pack de 3 pines",
    "verMedidas": true,
    "encargo": false,
    "enCamino": false,
    "imagen": "Fotos/Packs/pack_01_pokemon.jpg",
    "descripcion": "Cuestión de gustos, pero estos tres nunca sobran. ⚡",
    "alias": "pack pokemon, jolteon, espeon, squirtle, eeveelutions, kanto",
    "nuevo": true,
    "piezas": [
      {
        "nombre": "Jolteon",
        "medidas": "3.6 × 2.7 cm",
        "imagen": "Fotos/Pedido 11-26/Jolteon_Pin.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Espeon",
        "medidas": "3.6 × 2.7 cm",
        "imagen": "Fotos/Pedido 11-26/Scd0b328249bc4729b432883e36c02263g.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Squirtle con gafas",
        "medidas": "4.5 × 3.5 cm",
        "imagen": "Fotos/Pedido 11-26/Squirtle_Gafas_Pin.avif",
        "cantidad": 1,
        "precio": 2
      }
    ],
    "precioPack": 5.5
  },
  {
    "nombre": "Pack Cute & Sanrio 🎀",
    "categoria": "Packs",
    "precio": 4,
    "cantidad": 2,
    "broche": false,
    "medidas": "Pack de 3 pines",
    "verMedidas": true,
    "encargo": false,
    "enCamino": false,
    "imagen": "Fotos/Packs/pack_03_cute_sanrio.jpg",
    "descripcion": "Para bajarle un poquito al ritmo del día. 🎀",
    "alias": "pack sanrio, pack cute, hello kitty, cinnamoroll, escandalosos",
    "nuevo": true,
    "piezas": [
      {
        "nombre": "Hello Kitty",
        "medidas": "",
        "imagen": "Fotos/Packs/pack_03_hello_kitty.jpg",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Cinnamoroll (cono azul)",
        "medidas": "",
        "imagen": "Fotos/Pedido 11-26/Cinnamoroll_Helado.avif",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Los Escandalosos",
        "medidas": "",
        "imagen": "Fotos/Packs/pack_03_escandalosos.jpg",
        "cantidad": 1,
        "precio": 2
      }
    ],
    "precioPack": 5.5
  },
  {
    "nombre": "Pack Leyendas & Acción 🦇",
    "categoria": "Packs",
    "precio": 5,
    "cantidad": 1,
    "broche": false,
    "medidas": "Pack de 3 pines",
    "verMedidas": true,
    "encargo": false,
    "enCamino": false,
    "imagen": "Fotos/Packs/pack_09_accion_taquilla.jpg",
    "descripcion": "De todo un poco para quien no se queda con un solo mundo. 🦇",
    "alias": "pack leyendas, accion, lotr, señor de los anillos, attack on titan, batman",
    "nuevo": true,
    "piezas": [
      {
        "nombre": "Gandalf el Gris (LOTR) 🧙‍♂️",
        "medidas": "2.4 × 3.6 cm",
        "imagen": "Fotos/Packs/pack_09_gandalf.jpg",
        "cantidad": 1,
        "precio": 2
      },
      {
        "nombre": "Más allá de las murallas",
        "medidas": "2.5 × 3.3 cm",
        "imagen": "Fotos/Pedido 11-26/01_Armin_Arlert.avif",
        "cantidad": 1,
        "precio": 2.5
      },
      {
        "nombre": "El Señor de la Noche (Batman)",
        "medidas": "2.9 × 3.3 cm",
        "imagen": "Fotos/Pedido 11-26/e2d33764-a119-4945-9777-81f00075f3da.avif",
        "cantidad": 1,
        "precio": 2.5
      }
    ],
    "precioPack": 6.5
  },
  {
    "nombre": "Pack Botones Meme 😂",
    "categoria": "Packs",
    "precio": 4.5,
    "cantidad": 1,
    "broche": false,
    "medidas": "Pack de 5 botones redondos",
    "verMedidas": true,
    "encargo": false,
    "enCamino": false,
    "imagen": "Fotos/Packs/pack_07_botones_meme.jpg",
    "descripcion": "Uno para cada día de la semana (o casi). 😂",
    "alias": "pack botones, botones redondos, memes, gato guitarra, pez, perro",
    "nuevo": true,
    "piezas": [
      {
        "nombre": "Pez rojo con audífonos 🐟",
        "medidas": "",
        "imagen": "Fotos/Packs/meme_01_pez_audifonos.jpg",
        "cantidad": 1,
        "precio": 1
      },
      {
        "nombre": "Gato con guitarra eléctrica 🎸",
        "medidas": "",
        "imagen": "Fotos/Packs/meme_02_gato_guitarra.jpg",
        "cantidad": 1,
        "precio": 1
      },
      {
        "nombre": "Gato verde con estrellas 🐱",
        "medidas": "",
        "imagen": "Fotos/Packs/meme_03_gato_verde.jpg",
        "cantidad": 1,
        "precio": 1
      },
      {
        "nombre": "Chibi con pincel 🎨",
        "medidas": "",
        "imagen": "Fotos/Packs/meme_04_chibi_pincel.jpg",
        "cantidad": 1,
        "precio": 1
      },
      {
        "nombre": "Perro en la reja 🐶",
        "medidas": "",
        "imagen": "Fotos/Packs/meme_05_perro_reja.jpg",
        "cantidad": 1,
        "precio": 1
      }
    ],
    "precioPack": 4.5
  }
];
