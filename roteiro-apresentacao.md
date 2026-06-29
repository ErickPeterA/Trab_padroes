## Introdução
Como nosso grupo tem 3 integrantes, escolhemos 3 padrões da mesma categoria.

A categoria escolhida foi a dos padrões comportamentais.

Os padrões escolhidos foram Strategy, Observer e Command.

---

## O que são padrões comportamentais

Padrões comportamentais ajudam a organizar a comunicação entre objetos e a distribuição de responsabilidades dentro do sistema.

Eles não são códigos prontos, mas ideias que ajudam a resolver problemas comuns.

---

## Strategy

O primeiro padrão é o Strategy.

Ele serve para separar diferentes formas de fazer uma mesma tarefa.

No nosso exemplo, usamos cálculo de frete.

Sem o padrão, usamos vários `if` dentro da função.

Com o padrão, cada tipo de frete ficou separado em uma estratégia.

Isso deixa o código mais fácil de alterar caso seja necessário criar outro tipo de frete.

---

## Observer

O segundo padrão é o Observer.

Ele serve para avisar vários objetos quando alguma coisa acontece.

No nosso exemplo, usamos uma loja que avisa clientes quando chega um produto novo.

Sem o padrão, chamamos cada cliente diretamente.

Com o padrão, os clientes ficam em uma lista e todos são avisados automaticamente.

Isso facilita adicionar ou remover clientes que querem receber aviso.

---

## Command

O terceiro padrão é o Command.

Ele serve para separar uma ação de quem está pedindo essa ação.

No nosso exemplo, usamos uma lâmpada e um controle.

Sem o padrão, o controle chama direto os métodos da lâmpada.

Com o padrão, criamos comandos separados para ligar e desligar.

Assim o controle só executa o comando, sem precisar saber os detalhes.

---

## Comparativo

Os três padrões são comportamentais, mas cada um resolve um problema diferente.

O Strategy é bom quando existem várias formas de executar uma tarefa.

O Observer é bom quando uma mudança precisa avisar várias partes do sistema.

O Command é bom quando queremos transformar uma ação em algo separado e mais organizado.

---

## Conclusão

Concluímos que padrões de projeto ajudam a deixar o código mais organizado e mais fácil de manter.

Também vimos que eles devem ser usados quando fazem sentido.

Em exemplos pequenos, às vezes eles parecem aumentar o código, mas em projetos maiores ajudam bastante.
