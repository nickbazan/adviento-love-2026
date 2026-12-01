/* =====================================================================
   ✏️  1) CONFIGURACIÓN  — cambia estos datos
   ===================================================================== */
const CONFIG = {
  nombre: "Lucía",                 // nombre de tu novia
  de: "Tu nombre",                 // tu nombre (firma de las cartas)
  anio: 2026,                      // año del calendario
  totalDias: 25,                   // 1 al 25 de diciembre
  mezclarCasillas: true,           // true = casillas desordenadas (como en el video)
  semilla: 7,                      // cambia este número para otro orden
  intro: "Preparé algo especial para ti.\nUna sorpresa cada día hasta Navidad.",
};

/* =====================================================================
   ✏️  2) SORPRESAS  — una por día. Tipos disponibles:

   { tipo:"mensaje",  texto:"..." }
   { tipo:"carta",    titulo:"...", texto:"..." }
   { tipo:"foto",     src:"media/foto1.jpg", pie:"14 de febrero · primera foto" }
   { tipo:"cancion",  titulo:"...", artista:"...", src:"media/cancion.mp3", url:"https://open.spotify.com/..." }
   { tipo:"audio",    titulo:"...", src:"media/audio.mp3", texto:"(opcional)" }
   { tipo:"video",    titulo:"...", src:"media/video.mp4", poster:"media/portada.jpg" }
   { tipo:"vale",     texto:"Cancelar un enfado al instante", nota:"Uso infinito" }

   Pon tus fotos/audios/videos en la carpeta "media" junto a este archivo.
   Si un día no está en la lista, ella verá "se está preparando".
   ===================================================================== */
const SORPRESAS = {
  1:  { tipo:"foto", titulo:"Empezamos", src:"", pie:"Nuestra primera foto juntos" },
  2:  { tipo:"mensaje", texto:"Eres la mejor parte\nde mis días ♥" },
  3:  { tipo:"vale", texto:"Una cena a tu elección", nota:"Válido todo el año" },
  4:  { tipo:"cancion", titulo:"Nuestra canción", artista:"Artista", src:"", url:"" },
  5:  { tipo:"carta", titulo:"Para ti", texto:"Hay días en los que pienso en lo afortunado que soy de tenerte.\n\nGracias por existir en mi vida." },
  6:  { tipo:"audio", titulo:"Buenos días", src:"", texto:"Dale play, es para ti" },
  7:  { tipo:"video", titulo:"Un recuerdo", src:"", poster:"" },
  8:  { tipo:"vale", texto:"Cancelar un enfado al instante", nota:"Uso infinito" },
  // ➕ Agrega aquí las del 9 al 25, una por línea, siguiendo el mismo formato.
  25: { tipo:"carta", titulo:"Feliz Navidad", texto:"Llegamos al final del calendario, pero no de lo que siento por ti.\n\nTe amo." },
};
