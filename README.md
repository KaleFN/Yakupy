# 💧 Yaku: Proyecto Cambio Climático

> *Yaku* significa "agua" en quechua.
> Página web informativa e interactiva sobre la escasez de agua potable en Perú, con un mapa por departamentos, un minijuego y una comunidad en Discord.

## 👤 Integrantes

**Nombre del estudiante:** Kalef Chauca
**Nombre del equipo (si aplica):** Proyecto individual
**Curso:** Python Pro (Kodland)
**Fecha de entrega:** 26 de noviembre de 2026

---

## 📌 1. ¿Cuál es el problema?

**La escasez de agua potable en Perú**, agravada por el cambio climático.

Perú es uno de los países con más agua dulce de Sudamérica, pero está mal distribuida: la mayor parte está en la Amazonía, mientras que la mayoría de la población vive en la costa, una zona desértica.

**Datos clave:**
- Entre **3,3 millones** (SUNASS) y **más de 5 millones** (IPE, Censo 2025) de peruanos no tienen agua por red pública. La cifra cambia según la fuente y el método de medición.
- La cobertura nacional por red pública **bajó de 83,9 % en 2017 a 83,3 % en 2025** (IPE).
- **Más de la mitad** de las personas sin agua por red pública vive en **zonas urbanas**.
- El **27 %** de quienes sí tienen red pública recibe agua **menos de 12 horas al día**.
- Solo cerca del **42 %** de la población recibe agua con el nivel de cloro adecuado.
- **38 de 50** empresas de agua pierden al menos el **30 %** del agua que producen por fugas y conexiones clandestinas.
- En Lima y Callao, los hogares sin conexión pagan unas **6 veces más** por el agua que compran a camiones cisterna (S/ 141,20 al mes por 6,4 m³, según SUNASS).

**Relación con el cambio climático:**
- **Deshielo de glaciares andinos:** los glaciares alimentan ríos de los que dependen ciudades de la costa y la sierra. Al retroceder, reducen el agua disponible en temporada seca.
- **Sequías y lluvias irregulares:** afectan la agricultura y las fuentes de agua de las comunidades.
- **Contaminación** de ríos por minería informal, residuos y aguas servidas sin tratar.

---

## 💡 2. ¿Cuál es nuestra idea?

Crear **Yaku**, una página web que explica la crisis del agua en Perú de forma **ordenada, resumida, visual e interactiva**, y que invita a actuar.

La página combina 5 partes:

1. **Aprende:** situación, causas, consecuencias y qué puedo hacer, en tarjetas cortas y fáciles de leer.
2. **Calculadora de consumo:** el usuario mueve controles según sus hábitos y Python calcula sus litros diarios, el desglose y cuánto puede ahorrar.
3. **Mapa interactivo:** un mapa de los 24 departamentos más el Callao. Al hacer clic en uno, se muestran sus datos sobre el agua.
4. **Minijuego "Busca gotas":** un juego 2D pixelado con ranking de puntajes.
5. **Comunidad:** un servidor de Discord con un bot que comparte datos, consejos y quizzes sobre el agua.

---

## 🎯 3. ¿Cuál es el objetivo del proyecto?

**Objetivo general:**
Concientizar al público sobre la escasez de agua potable en Perú y fomentar acciones concretas para protegerla y contrarrestar el cambio climático.

**Objetivos específicos:**
- Explicar la crisis del agua con datos reales y verificados, sin textos largos.
- Mostrar que el problema es distinto en cada región del país.
- Enseñar hábitos de ahorro de agua de forma entretenida, con un juego y un quiz.
- Crear una comunidad donde las personas sigan aprendiendo y compartiendo.

**Cambio esperado:** que cada visitante entienda la magnitud del problema en su región y adopte al menos un hábito de ahorro de agua.

---

## ⚙️ 4. ¿Cómo funciona?

### Secciones de la página

Toda la web es **una sola página** (`html/index.html`). El menú lleva a cada sección y se marca la sección que estás viendo.


| Sección | Ancla | ¿Qué puede hacer el usuario? |
|---|---|---|
| Inicio | `#inicio` | Ver "Si el Perú fuera 100 personas" (100 gotas), las causas, una cinta de datos, "El viaje de una gota" (línea que se llena al bajar), mitos y realidades (tarjetas que se voltean) y pedir datos nuevos a Python |
| Aprende | `#aprende` | Recorrer 4 pestañas: situación (cifras y barras ciudad/campo), causas (acordeón), consecuencias y un compromiso interactivo con medidor |
| Mapa | `#mapa` | Hacer clic en un departamento (o elegirlo en la lista) y ver su acceso al agua, la diferencia ciudad/campo, el cloro y un análisis automático |
| Calcula | `#calcula` | Mover controles (ducha, cepillado, inodoro, platos, lavadora, riego, fugas) y ver sus litros diarios, un tanque que se llena, el desglose por actividad y consejos con litros ahorrados al mes |
| Juegos | `#juegos` | Jugar Busca gotas, guardar su puntaje y ver el ranking top 10 |
| Comunidad | `#comunidad` | Ver los canales del servidor, los retos de la semana, cómo unirse, las normas y probar una vista previa del bot |

### ¿Qué sucede cuando alguien usa el proyecto?

**Mapa interactivo:**
1. Al cargar, JavaScript pide `GET /api/regiones` y Python clasifica cada departamento (acceso alto, medio o bajo) para pintar el mapa.
2. El usuario hace clic en un departamento y JavaScript pide `GET /api/region/<id>`.
3. Python busca los datos en `regiones.json` (INEI, ENAPRES 2024), calcula su puesto entre los 25, la diferencia con el promedio nacional y la brecha ciudad/campo, y genera frases de análisis.
4. La página muestra la ficha: % de hogares con red pública, barras de ciudad, campo y cloro adecuado, y los mensajes de análisis.
5. Debajo del mapa están los 25 departamentos ordenados de mayor a menor acceso (lista armada con `ranking_departamentos()`), como barras comparadas con el promedio nacional.

**Calculadora de consumo:**
1. El usuario mueve los controles y JavaScript envía sus hábitos a `POST /api/calcular`.
2. Python (`calculadora.py`) limita los valores a rangos válidos, calcula los litros por actividad, el total diario, mensual y en botellas de 2,5 L.
3. Compara el resultado con 100 L (consumo responsable, SUNASS y OMS) y 134 L (promedio de Lima y Callao).
4. Genera consejos ordenados por cuánta agua ahorran al mes.

**Minijuego Busca gotas (hecho en Python):**
1. El juego está escrito en Python (`python/busca_gotas.py`) y corre dentro del navegador con **Pyodide** (Python convertido a WebAssembly). JavaScript (`js/busca_gotas.js`) solo carga Python y le pasa el teclado, el mouse y los botones.
2. Python dibuja el fondo y los sprites en pixel art, mueve el balde, hace caer las gotas, revisa los choques y suma puntos, racha y vidas.
3. Al terminar, el usuario escribe su nombre y Python envía el puntaje a Flask: `POST /api/puntaje`. Flask lo valida y lo guarda en SQLite.
4. La página consulta `GET /api/ranking` y muestra el top 10.
5. Si Flask no está encendido (por ejemplo, con Live Server), Python valida el puntaje con las mismas reglas y lo guarda en el navegador.

**Bot de Discord:**
| Comando | Respuesta |
|---|---|
| `!dato` | Un dato aleatorio sobre el agua en Perú |
| `!consejo` | Un consejo práctico para ahorrar agua |
| `!quiz` | Una pregunta con botones A-D; el primero que acierta suma 1 punto (30 segundos, un intento por persona, una pregunta cada 10 segundos por canal) |
| `!puntos` | Ranking del quiz (guardado en SQLite) |
| `!reto` | Un reto de ahorro de agua al azar |
| `!perfil` | Puntos, nivel y región de un miembro |
| `!invitacion` | Enlace para invitar al servidor |
| `!ayuda` | Lista de comandos |
| `!configurar` | *(equipo)* Crea los canales, roles y mensajes fijos del servidor |
| `!bienvenida` | *(equipo)* Muestra la bienvenida de prueba |
| `!limpiar N` | *(equipo)* Borra los últimos N mensajes |

**Comunidad en Discord (`servidor.py`):**
- **Bienvenida:** cuando alguien entra, el bot le da el rol 💧 Miembro Yaku y publica en #bienvenida una imagen con su foto (`tarjeta_bienvenida.py`, con Pillow) y sus primeros pasos.
- **Canales por secciones:** 📌 Inicio (bienvenida, reglas, anuncios, elige-tu-region), 💬 Comunidad (general, presentaciones, tu-region, ideas), 💧 Agua Perú (datos-del-agua, retos-semanales, quiz, comandos-bot) y 🔊 Salas de voz.
- **Regiones:** botones para elegir Costa, Sierra o Selva.
- **Niveles del quiz:** 💦 Primera Gota (5 puntos), 🌊 Río Vivo (15) y 🧊 Gota de Glaciar (30).

La web y el bot usan **el mismo archivo de contenido** (`contenido.json`), así que los datos solo se escriben una vez. La página Comunidad incluye un simulador que responde con esas mismas funciones de Python.

### Funciones principales en Python

| Función | ¿Qué hace? |
|---|---|
| `cargar_json(nombre)` | Lee los archivos de datos (`contenido.py`) |
| `redondear(numero, decimales)` / `formato(numero)` | Redondean (0,5 hacia arriba, igual que JavaScript) y escriben los números con coma decimal (`formato.py`) |
| `dato_aleatorio()`, `consejo_aleatorio()`, `pregunta_aleatoria()` | Eligen contenido al azar para la web y el bot (`contenido.py`) |
| `calcular_consumo(datos)` | Calcula litros diarios, desglose, nivel y consejos (`calculadora.py`) |
| `generar_consejos(...)` | Ordena los consejos por litros ahorrados (`calculadora.py`) |
| `ranking_departamentos()` | Ordena los 25 departamentos por acceso al agua (`regiones.py`) |
| `todos_los_datos()`, `todos_los_mitos()` | Datos para la cinta y tarjetas de mitos (`contenido.py`) |
| `nivel_acceso(porcentaje)` | Clasifica un departamento en alto, medio o bajo (`regiones.py`) |
| `posicion_en_ranking(id)` | Calcula el puesto del departamento entre los 25 (`regiones.py`) |
| `generar_mensajes(datos)` | Convierte los números en frases de análisis (`regiones.py`) |
| `analizar_region(id)` | Junta datos, puesto y mensajes de un departamento (`regiones.py`) |
| `validar_puntaje(nombre, puntos)` | Revisa que el nombre y el puntaje sean válidos (`database.py`) |
| `guardar_puntaje(nombre, puntos)` | Guarda el puntaje en SQLite (`database.py`) |
| `obtener_ranking(limite=10)` / `obtener_posicion(id)` | Devuelven el top 10 y el puesto de un puntaje (`database.py`) |
| `sumar_punto_quiz(usuario, nombre)` / `ranking_quiz()` | Puntos del quiz de Discord (`database.py`) |

**API interna (JavaScript ↔ Python):** `/api/dato`, `/api/consejo`, `POST /api/calcular`, `/api/quiz`, `/api/regiones`, `/api/region/<id>`, `/api/ranking` y `POST /api/puntaje`.

### Estructura del proyecto

```
yaku/
├── html/
│   └── index.html          # TODA la página: Inicio, Aprende, Mapa, Calcula, Juegos y Comunidad
├── css/
│   ├── styles.css          # Diseño
│   └── animaciones.css     # Animaciones (respeta "reducir movimiento")
├── js/
│   ├── datos.js            # Copia de los datos de Python (la genera python/generar_datos_js.py)
│   ├── api.js              # Conexión con Python; si no está encendido, usa la copia local
│   ├── mapa_peru.js        # Dibujo del mapa del Perú
│   ├── animaciones.js      # Aparición al hacer scroll, contadores, lluvia, olas
│   ├── main.js             # Menú, 100 gotas, dato aleatorio, viaje de la gota, mitos
│   ├── aprende.js          # Pestañas y compromiso
│   ├── mapa.js             # Mapa interactivo y ranking de departamentos
│   ├── calcula.js          # Calculadora
│   ├── busca_gotas.js      # Carga Python (Pyodide) y conecta los eventos del juego
│   └── comunidad.js        # Invitación a Discord y simulador del bot
├── img/
│   └── gota.svg            # Ícono de la pestaña
├── python/
│   ├── app.py              # Servidor Flask: entrega la página y responde la API
│   ├── contenido.py        # Datos, consejos y preguntas (web y bot)
│   ├── regiones.py         # Análisis del agua por departamento
│   ├── formato.py          # Redondeo y números con coma (igual que js/api.js)
│   ├── calculadora.py      # Calculadora de consumo de agua
│   ├── busca_gotas.py      # Juego Busca gotas (corre en el navegador con Pyodide)
│   ├── database.py         # SQLite: puntajes del juego y del quiz
│   ├── bot.py              # Bot de Discord: comandos, quiz y bienvenida
│   ├── servidor.py         # Canales, roles, niveles y mensajes fijos del servidor de Discord
│   ├── tarjeta_bienvenida.py # Imagen de bienvenida (Pillow)
│   ├── generar_datos_js.py # Copia data/*.json a js/datos.js
│   ├── data/
│   │   ├── contenido.json  # Datos, consejos, preguntas y mitos
│   │   ├── regiones.json   # Datos por departamento (INEI)
│   │   └── yaku.db         # Base de datos (se crea sola)
│   ├── requirements.txt
│   ├── .env.example        # Plantilla del archivo .env (token del bot)
│   └── .env                # Token del bot (no se sube a GitHub)
├── netlify/functions/
│   └── ranking.mjs         # Ranking compartido en Netlify (Netlify Blobs)
├── construir_sitio.mjs     # Arma la carpeta publicar/ para Netlify (sin .env ni base de datos)
├── netlify.toml            # Configuración de Netlify
├── package.json            # Dependencia de Netlify Blobs
├── docs/capturas/          # Imágenes para este README
├── .gitignore
└── README.md
```

### Cómo ver la página

**Opción 1: solo mirar el diseño (sin Python).**
Abre `html/index.html` en el navegador, o en VS Code clic derecho > *Open with Live Server*.
Todo se ve y funciona: el mapa, la calculadora, el juego y el simulador del bot usan la copia de los datos que está en `js/datos.js`. Los puntajes del juego se guardan solo en tu navegador.

**Opción 2: con Python (versión completa del proyecto).**
Python hace los cálculos y guarda el ranking en la base de datos SQLite.

```bash
# 1. Crear y activar el entorno virtual (desde la carpeta principal)
python -m venv venv
venv\Scripts\activate          # Windows

# 2. Instalar dependencias
pip install -r python/requirements.txt

# 3. Iniciar el servidor
cd python
python app.py                  # Abrir http://127.0.0.1:5000
```

Para ver los errores de Flask en detalle mientras programas, agrega `FLASK_DEBUG=1` en `python/.env`. No lo actives en un servidor público.

Cuando la página se abre desde `http://127.0.0.1:5000`, JavaScript le pide los datos a Python (`/api/...`). Si se abre como archivo, usa la copia local. El archivo que decide esto es `js/api.js`.

**Si cambias los datos** (`python/data/contenido.json` o `regiones.json`), ejecuta `python generar_datos_js.py` dentro de `python/` para actualizar la copia de `js/datos.js`.

### Publicar en Netlify (con ranking para siempre)

En Netlify la página funciona igual que con Live Server, pero el ranking de Busca gotas es **compartido y permanente**: lo guarda `netlify/functions/ranking.mjs` en Netlify Blobs.

1. Sube el proyecto a GitHub (el `.gitignore` deja fuera `python/.env` y `yaku.db`).
2. En https://app.netlify.com: **Add new project → Import an existing project → GitHub** y elige el repositorio.
3. No cambies nada: Netlify lee `netlify.toml` y pulsa **Deploy**.

Cada vez que subas cambios a GitHub, Netlify publica la nueva versión y el ranking se mantiene.

> ⚠️ No uses *Netlify Drop* (arrastrar la carpeta): ese método no publica funciones y el ranking volvería a guardarse solo en cada navegador.

### Bot de Discord

1. Entrar a https://discord.com/developers/applications y crear una aplicación llamada *Yaku*.
2. En **Bot**, pulsar *Reset Token* y copiar el token.
3. En la carpeta `python/`, copiar `.env.example` como `.env` y pegar el token en `DISCORD_TOKEN`.
4. En **Bot**, activar *Message Content Intent* y *Server Members Intent* (para la bienvenida).
5. En **OAuth2 > URL Generator**, marcar `bot` y los permisos *View Channels*, *Send Messages*, *Embed Links*, *Attach Files*, *Add Reactions*, *Read Message History*, *Create Invite*, *Manage Channels*, *Manage Roles* y *Manage Messages*. Abrir la URL generada e invitar al bot al servidor. Luego escribir `!configurar` en el servidor.
6. Ejecutar (con el entorno virtual activado):

```bash
cd python
python bot.py
```

**Botón de invitación de la página:** el enlace está en `js/comunidad.js`, en la constante `INVITACION_DISCORD`. Si creas una invitación nueva (con `!invitacion`), cámbiala ahí.

> El bot solo está en línea mientras `python bot.py` esté corriendo. Para que funcione las 24 horas, ejecútalo en una computadora o servicio que no se apague.

---

## 👥 5. ¿Quiénes utilizarían nuestro proyecto?

Está dirigido al **público en general**:

- **Familias:** para aprender hábitos de ahorro de agua en casa.
- **Estudiantes y profesores:** como material de apoyo para clases sobre medio ambiente y cambio climático.
- **Jóvenes:** atraídos por el minijuego, el ranking y la comunidad de Discord.
- **Comunidades y organizaciones locales:** para conocer la situación del agua en su departamento.

---

## 🌱 6. ¿Cómo ayuda al medio ambiente?

- **Crea conciencia con datos reales:** muestra la magnitud del problema y cómo cambia en cada región.
- **Promueve acciones concretas:** consejos de ahorro de agua que cualquier persona puede aplicar hoy.
- **Conecta el agua con el cambio climático:** explica el deshielo de glaciares, las sequías y la contaminación.
- **Enseña jugando:** el minijuego y el quiz refuerzan el mensaje de forma entretenida.
- **Forma comunidad:** el servidor de Discord mantiene a las personas aprendiendo después de visitar la página.

---

## 💻 7. ¿Qué herramientas utilizamos?

| Herramienta | Uso en el proyecto |
|---|---|
| **Python** | Lógica del servidor, API, base de datos y bot |
| **Flask** | Servidor web, rutas y API JSON |
| **SQLite** | Guardar los puntajes del juego |
| **discord.py** | Bot de la comunidad |
| **HTML y CSS** | Estructura y diseño moderno de la página |
| **Pyodide** | Ejecutar el juego Busca gotas, escrito en Python, dentro del navegador |
| **JavaScript** | Mapa interactivo, conexión del juego con la página y comunicación con la API |
| **SVG** | Mapa de los departamentos del Perú |
| **Visual Studio Code** | Editor de código |
| **Git y GitHub** | Control de versiones y repositorio |
| **Entorno virtual (venv)** | Aislar las dependencias del proyecto |

**Fuentes de datos:** INEI, SUNASS, IPE (Instituto Peruano de Economía) e INAIGEM.

---

## 🧠 8. ¿Qué aprendimos?

> *Completar al terminar el proyecto. Puntos esperados:*

- Crear un servidor con Flask que entrega la página y responde una API en formato JSON.
- Construir una API que envía y recibe datos en formato JSON.
- Conectar el frontend (JavaScript) con el backend (Python) mediante `fetch`.
- Guardar y consultar datos con SQLite.
- Programar un juego 2D en Python y ejecutarlo en el navegador con Pyodide.
- Crear un bot de Discord con comandos.
- Reutilizar el mismo contenido en dos plataformas (web y bot).
- Buscar, comparar y citar datos de fuentes oficiales.
- Organizar un proyecto con Git, GitHub y entornos virtuales.

---

## 🚧 9. ¿Qué dificultades encontramos?

> *Completar durante el desarrollo. Formato sugerido: problema, causa y solución.*

| Dificultad | ¿Cómo la solucionamos? |
|---|---|
| Las cifras sobre el agua cambian según la fuente (3,3 vs. más de 5 millones) | Se compararon fuentes y se indicó el origen de cada dato |
| *(ejemplo)* | *(ejemplo)* |
| *(ejemplo)* | *(ejemplo)* |

---

## 🚀 10. ¿Qué mejoraríamos en el futuro?

- **Nuevo minijuego "Planta árboles":** reforestar para proteger las cuencas de agua.
- **Cuentas de usuario** para guardar el progreso y los logros.
- **Conectar el bot con la web:** comando `!ranking` con los puntajes del juego.
- **Versión en quechua** de la información principal.
- **Datos actualizados automáticamente** desde fuentes oficiales.

---

## 📸 11. Imágenes del proyecto

> *Capturas en `docs/capturas/`. Falta agregar la del bot funcionando en tu servidor.*

**Pantalla principal**
![Inicio](docs/capturas/inicio.png)

**Sección Aprende**
![Aprende](docs/capturas/aprende.png)

**Mapa interactivo**
![Mapa](docs/capturas/mapa.png)

**Minijuego Busca gotas y ranking**
![Juego](docs/capturas/juego.png)

**Bot de Discord**
![Bot](docs/capturas/bot.png)

---

## 📚 Fuentes

- INEI: Encuesta Nacional de Programas Presupuestales (ENAPRES) y Censos Nacionales 2025.
- SUNASS: Superintendencia Nacional de Servicios de Saneamiento. Informe de consumo de agua en Lima y Callao (con REDES).
- SEDAPAL: consumo por actividad, fugas y uso del agua en el hogar.
- IPE: Instituto Peruano de Economía, informe sobre agua y saneamiento 2025.
- INAIGEM: Instituto Nacional de Investigación en Glaciares y Ecosistemas de Montaña (2023).
