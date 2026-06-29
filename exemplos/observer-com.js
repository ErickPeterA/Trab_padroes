const clientes = [];

function adicionarCliente(cliente) {
  clientes.push(cliente);
}

function avisarClientes(produto) {
  clientes.forEach(function(cliente) {
    cliente(produto);
  });
}

function chegouProduto(produto) {
  console.log('Chegou produto novo na loja.');
  avisarClientes(produto);
}

adicionarCliente(function(produto) {
  console.log('Cliente 1 recebeu aviso do produto: ' + produto);
});

adicionarCliente(function(produto) {
  console.log('Cliente 2 recebeu aviso do produto: ' + produto);
});

chegouProduto('Teclado gamer');
