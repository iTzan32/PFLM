var express = require('express');
var db = require('../db');

var router = express.Router();

function consultaEstadios() {
  return db('ESTADI')
    .join('EQUIP', 'ESTADI.EQUIP_ID', '=', 'EQUIP.ID')
    .join('COMPETICIO', 'EQUIP.COMPETICIO_ID', '=', 'COMPETICIO.ID')
    .select(
      'ESTADI.ID',
      'ESTADI.NOM',
      'ESTADI.DESCRIPCIO',
      'ESTADI.IMATGE',
      'ESTADI.AFORAMENT',
      'ESTADI.EQUIP_ID',
      'EQUIP.NOM as EQUIP_NOM',
      'COMPETICIO.NOM as COMPETICIO_NOM'
    );
}

function validarEstadio(estadio) {
  if (typeof estadio.NOM !== 'string' || estadio.NOM.trim() === '') {
    return 'El NOM es obligatorio';
  }

  if (
    estadio.AFORAMENT === '' ||
    estadio.AFORAMENT === null ||
    estadio.AFORAMENT === undefined ||
    isNaN(Number(estadio.AFORAMENT))
  ) {
    return 'El AFORAMENT debe ser un número';
  }

  if (
    estadio.EQUIP_ID === '' ||
    estadio.EQUIP_ID === null ||
    estadio.EQUIP_ID === undefined ||
    isNaN(Number(estadio.EQUIP_ID))
  ) {
    return 'El EQUIP_ID es obligatorio y debe ser un número';
  }

  return null;
}

function prepararEstadio(estadio) {
  return {
    NOM: estadio.NOM,
    DESCRIPCIO: estadio.DESCRIPCIO || '',
    IMATGE: estadio.IMATGE || '',
    AFORAMENT: Number(estadio.AFORAMENT),
    EQUIP_ID: Number(estadio.EQUIP_ID)
  };
}

router.get('/', function (req, res) {
  consultaEstadios()
    .then(function (estadios) {
      res.json(estadios);
    })
    .catch(function (error) {
      res.status(500).json({ error: error.message });
    });
});

router.get('/:id', function (req, res) {
  consultaEstadios()
    .where('ESTADI.ID', req.params.id)
    .first()
    .then(function (estadio) {
      if (!estadio) {
        return res.status(404).json({ error: 'Estadio no encontrado' });
      }

      res.json(estadio);
    })
    .catch(function (error) {
      res.status(500).json({ error: error.message });
    });
});

router.post('/', function (req, res) {
  var errorValidacion = validarEstadio(req.body);

  if (errorValidacion) {
    return res.status(400).json({ error: errorValidacion });
  }

  db('ESTADI')
    .insert(prepararEstadio(req.body))
    .then(function (ids) {
      return consultaEstadios().where('ESTADI.ID', ids[0]).first();
    })
    .then(function (estadio) {
      res.status(201).json(estadio);
    })
    .catch(function (error) {
      res.status(500).json({ error: error.message });
    });
});

router.put('/:id', function (req, res) {
  var errorValidacion = validarEstadio(req.body);

  if (errorValidacion) {
    return res.status(400).json({ error: errorValidacion });
  }

  db('ESTADI')
    .where('ID', req.params.id)
    .update(prepararEstadio(req.body))
    .then(function (numFilas) {
      if (numFilas === 0) {
        return null;
      }

      return consultaEstadios().where('ESTADI.ID', req.params.id).first();
    })
    .then(function (estadio) {
      if (!estadio) {
        return res.status(404).json({ error: 'Estadio no encontrado' });
      }

      res.json(estadio);
    })
    .catch(function (error) {
      res.status(500).json({ error: error.message });
    });
});

router.delete('/:id', function (req, res) {
  db('ESTADI')
    .where('ID', req.params.id)
    .del()
    .then(function (numFilas) {
      if (numFilas === 0) {
        return res.status(404).json({ error: 'Estadio no encontrado' });
      }

      res.json({ mensaje: 'Estadio eliminado correctamente' });
    })
    .catch(function (error) {
      res.status(500).json({ error: error.message });
    });
});

module.exports = router;
