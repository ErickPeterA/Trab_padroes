function calcularFrete(tipo, valor) {
  if (tipo === 'comum') {
    return valor + 10;
  }

  if (tipo === 'expresso') {
    return valor + 25;
  }

  return valor;
}

console.log('Frete comum: R$ ' + calcularFrete('comum', 100));
console.log('Frete expresso: R$ ' + calcularFrete('expresso', 100));
