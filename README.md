# Trabalho - Padrões de Desenvolvimento

## Integrantes

- Matheus Camacho
- Erick Peter
- Leterye Frollich

## Categoria escolhida

A categoria escolhida foi **padrões comportamentais**.

Esses padrões ajudam a organizar a forma como os objetos se comunicam e como as responsabilidades são distribuídas dentro do sistema.

Como o grupo tem 3 integrantes, foram escolhidos 3 padrões da mesma categoria:

1. Strategy
2. Observer
3. Command

---

# 1. Strategy

## Ideia principal

O padrão **Strategy** serve para separar diferentes formas de fazer alguma coisa.

Em vez de colocar vários `if` dentro de uma função, cada estratégia fica separada.

## Exemplo usado

Sistema simples de frete.

- Frete comum
- Frete expresso

## Sem o padrão

No exemplo sem padrão, a função calcula o frete usando `if`.

Se aparecer um novo tipo de frete, precisa mexer na função principal.

## Com o padrão

No exemplo com Strategy, cada tipo de frete fica em uma função separada.

A função principal só recebe qual estratégia ela deve usar.

## Pontos fortes

- Evita muitos `if`.
- Facilita adicionar novas formas de cálculo.
- O código fica mais separado.

## Pontos fracos

- Para exemplos pequenos pode parecer mais trabalhoso.
- Cria mais funções/classes.

---

# 2. Observer

## Ideia principal

O padrão **Observer** serve para avisar vários objetos quando alguma coisa acontece.

Um objeto principal guarda uma lista de interessados e avisa todos quando muda alguma informação.

## Exemplo usado

Sistema simples de notificação de uma loja.

Quando chega um produto novo, os clientes cadastrados recebem aviso.

## Sem o padrão

No exemplo sem padrão, as notificações são chamadas direto uma por uma.

Isso deixa o código preso a cada cliente.

## Com o padrão

No exemplo com Observer, os clientes são adicionados em uma lista.

Quando chega um produto novo, todos da lista são avisados automaticamente.

## Pontos fortes

- Facilita avisar vários objetos.
- Dá para adicionar ou remover interessados com facilidade.
- Diminui o acoplamento.

## Pontos fracos

- Pode ficar difícil acompanhar quem está sendo avisado.
- Se tiver muita gente na lista, pode gerar muitas chamadas.

---

# 3. Command

## Ideia principal

O padrão **Command** transforma uma ação em um objeto ou função separada.

Assim, quem executa o comando não precisa saber exatamente como ele funciona.

## Exemplo usado

Controle simples de uma lâmpada.

- Ligar lâmpada
- Desligar lâmpada

## Sem o padrão

No exemplo sem padrão, o controle chama direto os métodos da lâmpada.

O controle fica preso ao objeto lâmpada.

## Com o padrão

No exemplo com Command, as ações de ligar e desligar ficam separadas em comandos.

O controle apenas executa o comando recebido.

## Pontos fortes

- Separa quem pede a ação de quem executa.
- Facilita criar novas ações.
- Pode ser usado para histórico, desfazer ações ou filas.

## Pontos fracos

- Pode deixar o código maior.
- Para coisas simples, pode parecer desnecessário.

---

# Comparativo entre os padrões

| Padrão | Para que serve | Exemplo do trabalho |
|---|---|---|
| Strategy | Trocar algoritmos ou formas de fazer algo | Tipos de frete |
| Observer | Avisar vários objetos quando algo acontece | Avisar clientes sobre produto novo |
| Command | Separar uma ação em um comando | Ligar e desligar lâmpada |

Os três são da categoria comportamental, mas cada um resolve um problema diferente.

O Strategy ajuda quando existem várias formas de executar uma mesma tarefa.

O Observer ajuda quando uma mudança precisa avisar várias partes do sistema.

O Command ajuda quando queremos separar uma ação de quem está pedindo para ela acontecer.

---

# Conclusão

Com esse trabalho foi possível entender que os padrões de projeto não são códigos prontos, mas sim formas de organizar melhor o código.

Os três padrões escolhidos são comportamentais e ajudam a melhorar a comunicação e a organização entre objetos.

Também foi possível perceber que nem sempre vale a pena usar um padrão em um sistema pequeno. Mas em sistemas maiores, eles ajudam bastante na manutenção e na adição de novas funcionalidades.

---

# Como executar os exemplos

É necessário ter o Node.js instalado.

Para rodar todos os exemplos:

```bash
node index.js
```

Também é possível rodar cada exemplo separado:

```bash
node exemplos/strategy-sem.js
node exemplos/strategy-com.js
node exemplos/observer-sem.js
node exemplos/observer-com.js
node exemplos/command-sem.js
node exemplos/command-com.js
```
