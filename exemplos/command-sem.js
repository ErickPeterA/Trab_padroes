const lampada = {
  ligar: function() {
    console.log('Lampada ligada');
  },
  desligar: function() {
    console.log('Lampada desligada');
  }
};

function controle(acao) {
  if (acao === 'ligar') {
    lampada.ligar();
  }

  if (acao === 'desligar') {
    lampada.desligar();
  }
}

controle('ligar');
controle('desligar');
