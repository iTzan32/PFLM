# Estadios de fútbol API

Proyecto sencillo para practicar una API con Node.js, Express, Knex y SQLite.

La web está hecha con Vue y permite:

- Ver una lista de estadios de fútbol.
- Ver los equipos y las competiciones.
- Crear, modificar y eliminar estadios.

## Cómo arrancar el proyecto

Si todavía no existe la carpeta del proyecto, se clona el repositorio:

```bash
git clone https://github.com/iTzan32/PFLM.git
```

Después se entra en la carpeta y se instalan las dependencias:

```bash
cd PFLM
npm install
```

Si la carpeta ya existe, solo hay que entrar en ella y continuar desde
`npm install`.

Se crea la base de datos con datos de ejemplo:

```bash
npm run setup-db
```

Por último se arranca el servidor:

```bash
npm start
```

Cuando aparezca este mensaje ya está funcionando:

```text
Servidor funcionando en http://localhost:3000
```

## Base de datos

La base de datos es el archivo `estadis.sqlite`.

El comando `npm run setup-db` crea las tablas `COMPETICIO`, `EQUIP` y `ESTADI`
e inserta cinco estadios de ejemplo:

- Camp Nou
- Mestalla
- Estadio de la Cerámica
- Benito Villamarín
- Estadio de Vallecas

Los aforos son datos de referencia para practicar con la API. Si se vuelve a
ejecutar `npm run setup-db`, se borran los cambios realizados desde la web y
se recuperan los datos iniciales.

## Abrir la web

La página principal es:

```text
http://localhost:3000
```

Vue cambia el contenido sin recargar toda la web. También se puede entrar
directamente a cada vista:

```text
http://localhost:3000/#/estadis
http://localhost:3000/#/equips
http://localhost:3000/#/competicions
http://localhost:3000/#/estadis/nou
http://localhost:3000/#/estadis/modificar/1
```

## Ver los datos JSON

Estas direcciones devuelven los datos que utiliza Vue:

```text
http://localhost:3000/api
http://localhost:3000/api/test
http://localhost:3000/api/competicions
http://localhost:3000/api/competicions/1
http://localhost:3000/api/equips
http://localhost:3000/api/equips/1
http://localhost:3000/api/estadis
http://localhost:3000/api/estadis/1
```

## Rutas para crear, modificar y eliminar

| Método | Ruta | Para qué sirve |
| --- | --- | --- |
| POST | `/api/estadis` | Crear un estadio |
| PUT | `/api/estadis/:id` | Modificar un estadio |
| DELETE | `/api/estadis/:id` | Eliminar un estadio |

## Tutorial breve: cómo se ha creado

1. Se inicia Node e instalan las dependencias:

```bash
npm init -y
npm install express knex sqlite3
```

2. `db.js` conecta Knex con SQLite.
3. `setup-db.js` crea las tablas e inserta los datos iniciales.
4. `app.js` arranca Express y conecta las rutas de la API.
5. `routes/` realiza las consultas a la base de datos.
6. Vue y `fetch()` muestran y modifican los estadios desde el navegador.

## Función de cada archivo

- `package.json`: dependencias y comandos `npm`.
- `app.js`: arranca Express y conecta las rutas.
- `db.js`: conecta con `estadis.sqlite`.
- `setup-db.js`: crea la base de datos de ejemplo.
- `estadis.sqlite`: guarda competiciones, equipos y estadios.
- `routes/index.js`: sirve la web y las rutas básicas.
- `routes/competicions.js`: consulta competiciones.
- `routes/equips.js`: consulta equipos.
- `routes/estadis.js`: consulta y modifica estadios.
- `public/index.html`: define las vistas de Vue.
- `public/js/spa.js`: navegación y peticiones `fetch()`.
- `public/images/estadis/`: imágenes de los estadios.

Los nombres internos `estadis`, `equips` y `competicions` se mantienen en
catalán siguiendo el estilo de la práctica original.
