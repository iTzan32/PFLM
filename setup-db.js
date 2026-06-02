var db = require('./db');

db.schema
  .dropTableIfExists('ESTADI')
  .then(function () {
    return db.schema.dropTableIfExists('EQUIP');
  })
  .then(function () {
    return db.schema.dropTableIfExists('COMPETICIO');
  })
  .then(function () {
    return db.schema.dropTableIfExists('CIUTAT');
  })
  .then(function () {
    return db.schema.dropTableIfExists('PROVINCIA');
  })
  .then(function () {
    return db.schema.dropTableIfExists('PAIS');
  })
  .then(function () {
    return db.schema.createTable('COMPETICIO', function (tabla) {
      tabla.increments('ID').primary();
      tabla.string('NOM').notNullable();
    });
  })
  .then(function () {
    return db.schema.createTable('EQUIP', function (tabla) {
      tabla.increments('ID').primary();
      tabla.string('NOM').notNullable();
      tabla.integer('COMPETICIO_ID').notNullable();
    });
  })
  .then(function () {
    return db.schema.createTable('ESTADI', function (tabla) {
      tabla.increments('ID').primary();
      tabla.string('NOM').notNullable();
      tabla.text('DESCRIPCIO');
      tabla.string('IMATGE');
      tabla.integer('AFORAMENT').notNullable();
      tabla.integer('EQUIP_ID').notNullable();
    });
  })
  .then(function () {
    return db('COMPETICIO').insert([
      { ID: 1, NOM: 'Primera División' }
    ]);
  })
  .then(function () {
    return db('EQUIP').insert([
      { ID: 1, NOM: 'FC Barcelona', COMPETICIO_ID: 1 },
      { ID: 2, NOM: 'Valencia CF', COMPETICIO_ID: 1 },
      { ID: 3, NOM: 'Villarreal CF', COMPETICIO_ID: 1 },
      { ID: 4, NOM: 'Real Betis Balompié', COMPETICIO_ID: 1 },
      { ID: 5, NOM: 'Rayo Vallecano', COMPETICIO_ID: 1 }
    ]);
  })
  .then(function () {
    return db('ESTADI').insert([
      {
        ID: 1,
        NOM: 'Camp Nou',
        DESCRIPCIO: 'Estadio del FC Barcelona. Se encuentra en proceso de remodelación.',
        IMATGE: 'CampNou.webp',
        AFORAMENT: 62652,
        EQUIP_ID: 1
      },
      {
        ID: 2,
        NOM: 'Mestalla',
        DESCRIPCIO: 'Estadio del Valencia CF.',
        IMATGE: 'Mestalla.jpg',
        AFORAMENT: 49419,
        EQUIP_ID: 2
      },
      {
        ID: 3,
        NOM: 'Estadio de la Cerámica',
        DESCRIPCIO: 'Estadio del Villarreal CF.',
        IMATGE: 'Ceramica.jpg',
        AFORAMENT: 21332,
        EQUIP_ID: 3
      },
      {
        ID: 4,
        NOM: 'Benito Villamarín',
        DESCRIPCIO: 'Estadio histórico del Real Betis Balompié, actualmente en remodelación.',
        IMATGE: 'Villamarin.webp',
        AFORAMENT: 60721,
        EQUIP_ID: 4
      },
      {
        ID: 5,
        NOM: 'Estadio de Vallecas',
        DESCRIPCIO: 'Estadio del Rayo Vallecano.',
        IMATGE: 'Vallecas.jpg',
        AFORAMENT: 14708,
        EQUIP_ID: 5
      }
    ]);
  })
  .then(function () {
    console.log('Base de datos creada correctamente: estadis.sqlite');
    return db.destroy();
  })
  .catch(function (error) {
    console.error('Error al crear la base de datos:', error.message);
    db.destroy();
    process.exitCode = 1;
  });
