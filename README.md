# Lector de inglés científico

Creada y desarrollada por **Juan Camilo Rodríguez Moreno** ([@JuanCRoMo](https://github.com/JuanCRoMo)).

App web para leer libros y artículos de ciencia en inglés a partir de fotos, PDF o texto pegado. Sirve para aprender inglés mientras estudias.

- **Proyectos:** cada libro o artículo tiene su propio espacio, con sus páginas (ordenadas por número de página) y sus palabras.
- **Diccionario local:** al tocar una palabra aparece al instante su traducción desde un diccionario inglés–español guardado en el teléfono (Wiktionary, CC BY-SA 4.0; ver `dict/LEEME.md`), con enlace a WordReference. Funciona sin internet y no gasta cupo de la IA.
- **PDF:** el texto se extrae dentro del navegador con pdf.js. A la IA solo se le envía texto, que es más exacto que una foto. Si el PDF es escaneado, la página se lee como imagen.

- Toma una foto de la página y la IA copia el texto oración por oración.
- Las traducciones empiezan ocultas: las destapas solo cuando las necesitas.
- Escuchas cada oración o la página completa, con velocidad lenta, media o normal.
- Los verbos aparecen marcados con su tiempo verbal, y puedes pedir que te explique la gramática de cualquier oración.
- Tocas cualquier palabra para ver su significado y guardarla en tu vocabulario.
- Repasas tus palabras con tarjetas de repetición espaciada.
- Practicas pronunciación con el micrófono.
- Tiene una guía de uso que aparece la primera vez y se puede volver a ver desde Ajustes.
- Tiene 20 lecciones de gramática que funcionan sin internet y sin IA.
- Guarda tu progreso en el navegador: racha de días, páginas, lecciones y palabras.

Todo se guarda en el navegador de cada persona. La app no tiene servidor propio y ninguna clave de API va dentro del código.

## Cómo publicarla con GitHub Pages

1. En el repositorio, ve a **Settings → General**. Al final de la página, en **Danger Zone**, toca **Change visibility → Make public**. Si tienes GitHub Pro, puedes dejarlo privado.
2. Ve a **Settings → Pages**. En **Source** elige **Deploy from a branch**, la rama **main** y la carpeta **/ (root)**, y toca **Save**.
3. Espera 1 o 2 minutos. La app queda en `https://<tu-usuario>.github.io/lector-ingles/`.

## Cómo configurarla gratis con Google AI Studio

1. Entra a https://aistudio.google.com/apikey con una cuenta de Gmail personal. Las cuentas de universidad a veces lo tienen bloqueado.
2. Toca **Create API key** y elige o crea un proyecto.
3. Copia la clave completa (es una línea larga de letras, números y símbolos).
4. En la app, ve a **Ajustes**. En **Servicio** elige **Google AI Studio (Gemini)** y pega la clave.
5. Toca **Ver modelos disponibles** y elige uno marcado como **Gratis** que diga **Lee fotos**, idealmente un *Flash*.
6. Toca **Guardar y probar**. Cuando diga "Conexión correcta", ve a **Leer** y toma la primera foto.

Para que siga siendo gratis, no actives la facturación en AI Studio. Los límites diarios se reinician a las 3:00 a. m., hora de Colombia.

## Usarla en el celular

Abre el enlace en Chrome y toca **⋮ → Agregar a la pantalla principal**. Para pasar tu progreso a otro equipo, usa **Progreso → Descargar copia** y luego **Importar copia** en el otro equipo.

## Archivos

| Archivo | Qué contiene |
|---|---|
| `index.html` | La app completa: interfaz, lógica, almacenamiento y conexión con las IA. |
| `lecciones.js` | El contenido de las lecciones de gramática. Para agregar una lección, copia un bloque y cámbiale el `id`. |

Servicios de IA compatibles: Google AI Studio (gratis), Groq (gratis), OpenRouter (tiene modelos `:free`), OpenAI y Anthropic (de pago), y cualquier servicio compatible con la API de OpenAI.
