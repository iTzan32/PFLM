var createApp = Vue.createApp;

function estadioVacio() {
  return {
    NOM: '',
    DESCRIPCIO: '',
    IMATGE: '',
    AFORAMENT: '',
    EQUIP_ID: ''
  };
}

createApp({
  data: function () {
    return {
      vista: '',
      estadios: [],
      equipos: [],
      competiciones: [],
      formulario: estadioVacio(),
      estadioId: null,
      error: ''
    };
  },

  mounted: function () {
    window.addEventListener('hashchange', this.actualizarRuta);
    this.actualizarRuta();
  },

  beforeUnmount: function () {
    window.removeEventListener('hashchange', this.actualizarRuta);
  },

  methods: {
    navegar: function (ruta) {
      window.location.hash = '#/' + ruta;
    },

    actualizarRuta: function () {
      var ruta = window.location.hash.replace(/^#\/?/, '');
      var modificar = ruta.match(/^estadis\/modificar\/(\d+)$/);

      this.error = '';

      if (!ruta) {
        this.navegar('estadis');
      } else if (ruta === 'estadis') {
        this.vista = 'estadios';
        this.cargarEstadios();
      } else if (ruta === 'equips') {
        this.vista = 'equipos';
        this.cargarEquipos();
      } else if (ruta === 'competicions') {
        this.vista = 'competiciones';
        this.cargarCompeticiones();
      } else if (ruta === 'estadis/nou') {
        this.vista = 'nuevo-estadio';
        this.formulario = estadioVacio();
        this.cargarEquipos();
      } else if (modificar) {
        this.vista = 'modificar-estadio';
        this.estadioId = modificar[1];
        this.cargarEquipos();
        this.cargarEstadio();
      } else {
        this.navegar('estadis');
      }
    },

    pedirJson: function (url, opciones) {
      return fetch(url, opciones).then(function (respuesta) {
        return respuesta.json().then(function (datos) {
          if (!respuesta.ok) {
            throw new Error(datos.error || 'Ha ocurrido un error');
          }

          return datos;
        });
      });
    },

    cargarEstadios: function () {
      var app = this;

      this.pedirJson('/api/estadis')
        .then(function (datos) {
          app.estadios = datos;
        })
        .catch(function (error) {
          app.error = 'No se han podido cargar los estadios: ' + error.message;
        });
    },

    cargarEquipos: function () {
      var app = this;

      this.pedirJson('/api/equips')
        .then(function (datos) {
          app.equipos = datos;
        })
        .catch(function (error) {
          app.error = 'No se han podido cargar los equipos: ' + error.message;
        });
    },

    cargarCompeticiones: function () {
      var app = this;

      this.pedirJson('/api/competicions')
        .then(function (datos) {
          app.competiciones = datos;
        })
        .catch(function (error) {
          app.error = 'No se han podido cargar las competiciones: ' + error.message;
        });
    },

    cargarEstadio: function () {
      var app = this;

      this.pedirJson('/api/estadis/' + this.estadioId)
        .then(function (datos) {
          app.formulario = datos;
        })
        .catch(function (error) {
          app.error = error.message;
        });
    },

    guardarNuevoEstadio: function () {
      var app = this;

      this.pedirJson('/api/estadis', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(this.formulario)
      })
        .then(function () {
          app.navegar('estadis');
        })
        .catch(function (error) {
          app.error = error.message;
        });
    },

    guardarCambios: function () {
      var app = this;

      this.pedirJson('/api/estadis/' + this.estadioId, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(this.formulario)
      })
        .then(function () {
          app.navegar('estadis');
        })
        .catch(function (error) {
          app.error = error.message;
        });
    },

    modificarEstadio: function (id) {
      this.navegar('estadis/modificar/' + id);
    },

    eliminarEstadio: function (id) {
      var app = this;

      if (!confirm('¿Seguro que quieres eliminar este estadio?')) {
        return;
      }

      this.pedirJson('/api/estadis/' + id, {
        method: 'DELETE'
      })
        .then(function () {
          app.cargarEstadios();
        })
        .catch(function (error) {
          app.error = error.message;
        });
    },

    imagenEstadio: function (imagen) {
      if (!imagen) {
        return 'images/estadis/default.svg';
      }

      if (imagen.startsWith('http')) {
        return imagen;
      }

      return 'images/estadis/' + imagen;
    },

    usarImagenPorDefecto: function (evento) {
      evento.target.src = 'images/estadis/default.svg';
    }
  }
}).mount('#app');
