# 🗳️ App de Recuento Electoral y Censo para Interventor (Huesca)

Aplicación web diseñada específicamente para el rol de **Interventor / Apoderado** en una mesa electoral de la provincia de **Huesca** durante las Elecciones Generales (Congreso de los Diputados y Senado).

---

## 📂 Dos Versiones Disponibles

| Versión | Archivo | Acceso Rápido | Propósito |
| :--- | :--- | :--- | :--- |
| 🏛️ **OFICIAL** | `oficial.html` | `abrir_oficial.bat` | **Día de las elecciones**: Entorno 100% limpio, sin botones de simulación ni censo de prueba. Almacenamiento aislado (`escrutinio_huesca_oficial_v1`). |
| 🧪 **MUESTRA / PRUEBAS** | `index.html` | `abrir_muestra.bat` | **Para practicar previamente**: Incluye botón `🧪 Simular Prueba` (con escrutinio simulado y cálculo de escaños) y `📄 Cargar Censo Muestra` (hoja oficial ficticia de 20 electores). Almacenamiento independiente (`escrutinio_huesca_data_v1`). |

---

## 🏛️ Gestión Total de Candidaturas y Catálogo Oficial BOE

1. **Borrado Total e Individual**:
   - Cada candidatura (partido o candidato) cuenta con su botón `🗑️` para eliminarla de la lista.
   - Botón **`🗑️ Vaciar Lista`** en Congreso y en Senado para dejar la pantalla completamente limpia y vacía.
2. **Buscador y Cargador Oficial BOE (`🏛️ Añadir desde BOE`)**:
   - **Catálogo Oficial Proclamado**: Incluye las candidaturas proclamadas en el BOE para la circunscripción de Huesca (BOE-A-2023-15066).
   - **Buscador en tiempo real**: Escribe cualquier sigla o nombre (PP, PSOE, VOX, Sumar, Melania Mur, Begoña Nasarre, PAR, Existe...) y añade solo las que concurran en tu mesa con `➕ Añadir`.
   - **Carga masiva en 1 clic**: Botón `⚡ Cargar Todas las Oficiales del BOE` para poblar la mesa con las listas oficiales en un segundo.
   - **Importador de texto copiado**: Pega cualquier texto de una nueva resolución del BOE o de la Junta Electoral y se añaden automáticamente.

---

## 📥 Censo Digital (Sin Fotos) y Cuaderno de Votantes

Para mesas donde se dispone del listado digital facilitado por el partido o no se deseen tomar fotos en papel:
- **Botón `📥 Censo Digital`**:
  1. **✍️ Pegar Lista de Electores**: Copia directamente desde Excel, LibreOffice, Word o un PDF el listado (número de orden, apellidos y nombre, DNI). La aplicación detecta automáticamente las columnas y formatea las hojas.
  2. **📂 Subir Archivo**: Carga directamente archivos `.csv`, `.tsv` o `.txt` con el censo de la mesa.
  3. **🔢 Generar por Rango (ej: 1 al 480)**: Crea de inmediato todas las hojas numeradas de 25 en 25 electores con formato oficial del censo para tachar por número.
- **Formato Oficial Cuadriculado**: Genera páginas de 25 electores idénticas a los libros oficiales del Instituto Nacional de Estadística (INE) y las guarda permanentemente en la base de datos interna (**IndexedDB**).

---

## 💾 Persistencia Real en Disco (IndexedDB)

- **Las fotos del censo y los subrayados NUNCA desaparecen**: Se guardan permanentemente en la base de datos interna del navegador (**IndexedDB**).
- Aunque cierres la ventana, salgas de la aplicación, cierres el navegador o reinicies el móvil, al volver a abrir **todas las hojas del censo y sus marcas siguen exactamente ahí**.
- **Compresión inteligente automática**: Al fotografiar una hoja del censo con la cámara de tu móvil, la imagen se optimiza automáticamente a alta resolución legible (1800 px) pasando de 15 MB a ~300 KB, garantizando que el almacenamiento nunca se llene y que la aplicación responda al instante.

---

## 📋 Control de Censo y Consulta de Votantes

- **Subrayado garantizado**: Al tocar cualquier votante o introducir su número, queda **siempre subrayado por debajo** con línea nítida y fondo fluorescente, manteniendo nombres y DNIs 100% legibles.
- **Buscador de electores en tiempo real**: Escribe el número de cualquier votante (ej: `14`) para comprobar al instante si ya ha votado, a qué hora, en qué hoja y con qué modalidad.
- **Gestor visual de hojas**: Galería para organizar Pág 1, Pág 2, etc., con miniaturas y recuento de votos por hoja.
- **Respaldo en archivo**: Botón para descargar una copia de seguridad física completa (`.JSON`) con fotos y datos.

---

## 📊 Escrutinio y Resultados

- **Congreso de los Diputados**: Cuadre de urna en tiempo real con el censo, candidatos oficiales de Huesca y **Simulador Ley d'Hondt oficial (3 escaños)** con cocientes y cálculo de votos para el próximo escaño.
- **Senado**: Candidatos nominales y **Ranking de Senadores Electos (4 escaños)** con margen de corte.
- **Acta Oficial (PDF)**: Genera e imprime el acta legal de sesión y escrutinio en blanco y negro optimizado para impresora.
- **Envío WhatsApp**: Mensaje estructurado con el resultado de la mesa para el responsable electoral a un solo clic.

---

## 📷 Cámara en Tableta y Escáner OCR (Censo y Papeletas)

- **Cámara en Directo integrada**: Permite hacer fotos de hojas del censo y papeletas del Congreso/Senado directamente desde dentro del navegador de la tableta (sin recargas de pestaña en Android/iPad), además de botones alternativos para **Cámara Nativa** y **Galería / Archivo**.
- **OCR Local 100% Offline (Tesseract.js)**: Lee automáticamente candidaturas de papeletas blancas (Congreso) y sepia (Senado), y también permite extraer listados de electores de hojas del censo fotografiadas. Incluye detección automática de WebAssembly SIMD/no-SIMD y preprocesado de contraste para papel sepia.

---

## 🌐 Publicación en GitHub Pages (Recomendado para Tableta y Móvil)

Subir este proyecto a **GitHub Pages** ofrece conexión segura **HTTPS gratuita**, lo que desbloquea en cualquier tableta o móvil:
1. **Cámara en directo integrada** dentro de la app (`getUserMedia`).
2. **Motor OCR local 100% offline** (el Service Worker descarga y cachea `tesseract.min.js`, `worker.min.js`, los núcleos WebAssembly y el diccionario español `spa.traineddata.gz`).
3. **Instalación como App nativa (PWA)** desde Chrome/Safari ("Instalar App" / "Añadir a la pantalla de inicio"), abriendo directamente `oficial.html` tanto en horizontal como en vertical.
4. **Privacidad total (RGPD)**: GitHub solo aloja el código vacío de la app; **ninguna foto del censo ni dato de votantes se envía jamás a GitHub ni a ningún servidor** — todo se guarda únicamente en el almacenamiento local (`IndexedDB` / `localStorage`) de tu tableta.

- **Versión Oficial**: `https://<tu-usuario>.github.io/<nombre-repo>/oficial.html`
- **Versión Muestra / Pruebas**: `https://<tu-usuario>.github.io/<nombre-repo>/index.html`

---

## 📱 Cómo abrirla y usarla

- **En tableta o móvil (Mejor opción)**: Abre tu enlace de **GitHub Pages** (`.../oficial.html`) una vez con Wi-Fi, pulsa **Instalar App** y ya funcionará al 100% sin internet el día de las elecciones.
- **En este ordenador**: Haz doble clic en `abrir_oficial.bat` o inicia el servidor local con `iniciar_servidor.bat`.
