var express = require('express');
var db = require('../db');

var router = express.Router();

function consultaEquipos() {
  return db('EQUIP')
    .join('COMPETICIO', 'EQUIP.COMPETICIO_ID', '=', 'COMPETICIO.ID')
    .select(
      'EQUIP.ID',
      'EQUIP.NOM',
      'EQUIP.COMPETICIO_ID',
      'COMPETICIO.NOM as COMPETICIO_NOM'
    );
}

router.get('/', function (req, res) {
  consultaEquipos()
    .then(function (equipos) {
      res.json(equipos);
    })
    .catch(function (error) {
      res.status(500).json({ error: error.message });
    });
});

router.get('/:id', function (req, res) {
  consultaEquipos()
    .where('EQUIP.ID', req.params.id)
    .first()
    .then(function (equipo) {
      if (!equipo) {
        return res.status(404).json({ error: 'Equipo no encontrado' });
      }

      res.json(equipo);
    })
    .catch(function (error) {
      res.status(500).json({ error: error.message });
    });
});

module.exports = router;
