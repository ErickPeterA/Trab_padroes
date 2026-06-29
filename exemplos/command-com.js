const lampada = {
  ligar: function() {
    console.log('Lampada ligada');
  },
  desligar: function() {
    console.log('Lampada desligada');
  }
};

function comandoLigar() {
  lampada.ligar();
}

function comandoDesligar() {
  lampada.desligar();
}

function controle(comando) {
  comando();
}

controle(comandoLigar);
controle(comandoDesligar);
