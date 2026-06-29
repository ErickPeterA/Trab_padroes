function freteComum(valor) {
  return valor + 10;
}

function freteExpresso(valor) {
  return valor + 25;
}

function calcularFrete(valor, estrategia) {
  return estrategia(valor);
}

console.log('Frete comum: R$ ' + calcularFrete(100, freteComum));
console.log('Frete expresso: R$ ' + calcularFrete(100, freteExpresso));
