angular.module('aplicacaoEvento')
.controller('inscricaoControl', function (eventoModel) {
  var vm = this;

  vm.novoParticipante = {};
  vm.participantes = eventoModel.listar();

  vm.adicionarParticipante = function () {
    if (vm.formularioValido()) {
      eventoModel.adicionar({
        nome: vm.novoParticipante.nome,
        email: vm.novoParticipante.email
      });
      vm.novoParticipante = {}; // limpa os campos
    }
  };

  vm.formularioValido = function () {
    return vm.novoParticipante.nome &&
           vm.novoParticipante.email &&
           vm.novoParticipante.email.includes('@');
  };
});
