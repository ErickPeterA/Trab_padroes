function avisarCliente1(produto) {
  console.log('Cliente 1 recebeu aviso do produto: ' + produto);
}

function avisarCliente2(produto) {
  console.log('Cliente 2 recebeu aviso do produto: ' + produto);
}

function chegouProduto(produto) {
  console.log('Chegou produto novo na loja.');
  avisarCliente1(produto);
  avisarCliente2(produto);
}

chegouProduto('Teclado gamer');
