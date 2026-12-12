import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://stikazo.vercel.app');
  const homeUrl = new URL('/', origin).href;
  const privacyUrl = new URL('/privacidad', origin).href;
  const termsUrl = new URL('/terminos', origin).href;

  const content = `# Stikazo

> Stikazo es una aplicación móvil para iOS, iPadOS y Android desarrollada por cry.code que permite crear stickers con sonido para WhatsApp, procesando todo 100 % en el dispositivo sin cuentas, sin servidores y sin recopilar datos personales.

## Resumen rápido (Datos verificados)

- **Nombre de la app:** Stikazo
- **Desarrollador:** cry.code
- **ID de paquete:** \`com.crycode.stikazo\`
- **Plataformas:** iOS 15.0+ (iPhone y iPad), Android 7.0+ (API 24+)
- **Idiomas:** Español e Inglés
- **Procesamiento:** 100 % local en el dispositivo mediante FFmpeg (GNU LGPL v3) con codificación H.264 por hardware
- **Privacidad:** 0 datos recopilados, 0 rastreo (\`NSPrivacyTracking = false\`), sin cuentas ni servidores propios
- **Compatibilidad de sonido en WhatsApp:** WhatsApp 2.26.48 o superior (Android 2.26.48.10+ / iOS 2.26.48.23+). En versiones anteriores los packs se agregan sin sonido y el MP4 cuadrado queda disponible para galería/compartir.

## Funcionalidades principales

- **4 fuentes de creación:** Galería (imagen, GIF o video), Cámara (video), Foto al instante y Solo texto (con fondo de color o transparente).
- **Audio flexible:** Audio original del video, archivo externo (MP3, M4A, WAV, AAC, OGG), grabación con micrófono (hasta 30 s) o sin audio, más ajuste de sincronía de ±1 segundo (en milisegundos).
- **Editor 1:1 (512×512):** Encuadre con pellizco y arrastre, duración de 5 s o 10 s y texto superpuesto con color, tamaño y posición (arriba, centro o abajo).
- **Packs oficiales con sonido:** Exporta packs de 3 a 30 stickers (separando automáticamente animados y estáticos según las reglas de WhatsApp), con audio **Ogg Opus mono 48 kHz** (≤ 10 s, ≤ 1 MB) normalizado automáticamente (\`loudnorm\`).
- **Compresión inteligente:** Optimiza FPS, calidad y duración para cumplir los límites de WhatsApp (WebP animado ≤ 500 KB, estático ≤ 100 KB) y genera además un video cuadrado MP4 (512×512 H.264 + AAC).
- **Organización y apariencia:** Filtros (Todos, Con sonido, Animados, Estáticos), selección múltiple y modo Claro, Oscuro o Automático.

## Cómo usar Stikazo en WhatsApp (3 pasos)

1. Crea al menos 3 stickers (se agrupan solos en packs compatibles: animados y estáticos van en packs separados).
2. Abre la pestaña «Packs», selecciona tu pack y toca «Agregar a WhatsApp».
3. En cualquier chat de WhatsApp (2.26.48 o superior), toca el sticker y sonará.

## Enlaces oficiales

- [Página principal de Stikazo](${homeUrl}): Descripción completa, capturas reales, funciones y preguntas frecuentes.
- [Política de Privacidad](${privacyUrl}): Permisos, declaración de cero recopilación de datos, envío local a WhatsApp y cumplimiento App Store / Google Play.
- [Términos y Condiciones](${termsUrl}): Licencia de uso, requisitos técnicos, propiedad intelectual, no afiliación con WhatsApp/Meta y licencias de código abierto (FFmpeg LGPL v3).
- [App Store (cry.code)](https://apps.apple.com/ng/developer/cristhia-recalde/id1822686926): Apps oficiales del desarrollador en iOS / iPadOS.
- [Google Play (cry.code)](https://play.google.com/store/apps/developer?id=cry.code): Apps oficiales del desarrollador en Android.

## Aviso legal

Stikazo es una aplicación independiente desarrollada por cry.code y no está afiliada, asociada ni respaldada por WhatsApp LLC ni Meta Platforms, Inc.
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
