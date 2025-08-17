angular.module('aplicacaoEvento')
.factory('eventoModel', function () {
  var participantes = [];

  return {
    listar: function () {
      return participantes;
    },
    adicionar: function (participante) {
      participantes.push(participante);
    }
  };
});
