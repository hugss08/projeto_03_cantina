# Cantina Sabores do Campus — Catálogo dinâmico

Projeto final de **Desenvolvimento Front-End II** — Tecnologia em Sistemas para Internet, IFPI Campus São Raimundo Nonato.
Projeto 03 da lista de projetos (Equipe 15).

**Repositório:** https://github.com/hugss08/projeto_03_cantina

## Integrantes

- Hugo Henrique Borges Costa
- Victor Emanuel de Santana Castro

## Objetivo do sistema

Catálogo de página única para a Cantina Sabores do Campus apresentar os itens do cardápio, com preços, descontos e o sabor ou recheio de cada item. Pelo sistema é possível cadastrar, editar, excluir, buscar e filtrar produtos sem recarregar a página.

## Como abrir

1. Baixe ou clone o repositório.
2. Abra o arquivo `index.html` no navegador (Chrome, Edge ou Firefox).

Não é preciso instalar nada. O Bootstrap é carregado **por CDN**, então o computador precisa estar **conectado à internet** para o visual e o modal funcionarem.

## Organização dos arquivos

```
index.html        página única (navbar, formulário, catálogo, rodapé e modal)
css/estilo.css    estilo próprio (cores da cantina e foco visível)
js/calculo.js     funções calcularPrecoFinal() e formatarMoeda()
js/app.js         dados, cards, cadastro, validação, busca, filtro, edição, exclusão e contadores
README.md         esta documentação e o roteiro de testes
```

## Funcionalidades

- Catálogo com os 4 produtos iniciais da ficha (IDs 1 a 4); o próximo cadastro recebe o ID 5.
- Cadastro com validação de todos os campos, erros junto a cada campo e destaque do campo inválido.
- Preço final calculado por função e exibido em reais (ex.: R$ 9,00), com o desconto em percentual.
- Cards criados com `createElement()`, `textContent` e `append()`, com botões **Editar** e **Excluir**.
- Busca pelo nome (durante a digitação) combinada com o filtro por categoria.
- Aviso "Nenhum produto encontrado." e aviso de catálogo vazio.
- Edição pelo ID, com o botão "Salvar alterações" e o botão "Cancelar edição".
- Exclusão com confirmação em um modal do Bootstrap; IDs excluídos não são reutilizados.
- Botão para mostrar e ocultar o formulário sem perder o que foi digitado.
- Contadores: total cadastrado, quantidade exibida e o contador específico.

## Recursos do Bootstrap utilizados

- **Navbar** recolhível, com links para Cadastro, Catálogo e Sobre.
- **Container e grid** (`row`, `col`, `row-cols-*`): 1 card por linha no celular e até 3 no computador.
- **Formulários**: `form-control`, `form-select`, `form-label`, `is-invalid` e `invalid-feedback`.
- **Buttons**: `btn-primary`, `btn-outline-primary`, `btn-outline-danger`, `btn-secondary`.
- **Cards**: `card`, `card-body`, `card-title`, `card-text`.
- **Alerts**: mensagens de sucesso, aviso e erro.
- **Modal**: confirmação da exclusão, com Cancelar e Excluir.
- **Badge**: indicador "Modo de edição".

## Campo e contador específicos

- **Campo específico:** Sabor ou recheio (propriedade `sabor`) — texto obrigatório, com pelo menos 2 caracteres.
- **Contador específico:** "Bebidas no cardápio: N" — conta os produtos da categoria Bebidas no array completo (começa em 2).

## Participação de cada integrante

Conforme o histórico de commits do repositório:

**Victor Emanuel de Santana Castro**

- Estrutura inicial do projeto e barra de navegação (navbar) — 04/12
- Formulário de cadastro de produtos: campos, rótulos e áreas de erro — 04/12
- Área do cardápio: contadores, busca, filtro por categoria, aviso de nenhum produto e área dos cards — 05/12
- Rodapé com os integrantes e modal de confirmação da exclusão — 06/12
- Correção do nome dos integrantes no README — 07/12

**Hugo Henrique Borges Costa**

- Correção da estrutura do HTML e organização das pastas `css/` e `js/` — 05/12
- Estilo visual da cantina (`css/estilo.css`) — 05/12
- Funções `calcularPrecoFinal()` e `formatarMoeda()` (`js/calculo.js`) — 05/12
- Produtos iniciais da ficha e exibição dos produtos em cards — 05/12
- Cadastro com validação, busca, filtro, edição, exclusão com o modal e contadores (`js/app.js`) — 07/12
- README com o roteiro de testes — 07/12

## Limitações conhecidas

- Não há persistência: ao atualizar a página, o catálogo volta aos 4 produtos iniciais e o próximo ID volta a ser 5 (comportamento esperado pelo enunciado).
- O Bootstrap depende de internet, porque é carregado por CDN.
- A busca procura apenas pelo nome do produto (não pelo sabor ou recheio).
- Não há ordenação dos cards por nome ou preço.
- Não há login: qualquer pessoa com a página aberta pode cadastrar, editar e excluir.

## Roteiro de testes (seção 7 do enunciado)

| Caso | Ação ou entrada | Resultado esperado | Resultado observado |
|---|---|---|---|
| 1 | Abrir o sistema. | Quatro cards; total 4; exibidos 4; contador específico 2; aviso de lista vazia oculto. | Conforme o esperado: 4 cards, total 4, exibidos 4, bebidas 2 e aviso oculto. |
| 2 | Enviar o formulário vazio. | Mensagens nos campos obrigatórios; nenhum cadastro. | Conforme o esperado: todos os campos ficaram vermelhos com a mensagem e nada foi cadastrado. |
| 3 | Informar preço −1 e desconto 101. | Os dois erros aparecem junto aos campos; os dados digitados continuam no formulário. | Conforme o esperado: os dois erros apareceram e os valores continuaram nos campos. |
| 4 | Testar os limites em cadastros válidos: preço 0 e desconto 0; depois, desconto 100. | Os três valores são aceitos; com desconto 100, o preço final é R$ 0,00. | Conforme o esperado: os três cadastros foram aceitos; com desconto 100 o preço final foi R$ 0,00. |
| 5 | Cadastrar um produto válido com preço 240, desconto 25 e campo específico preenchido, em Lanches ou Sobremesas. | ID 5; preço final R$ 180,00; total 5; contador específico continua 2. | Conforme o esperado: ID 5, preço final R$ 180,00, total 5 e bebidas continuou 2. |
| 6 | Buscar " SUCO " (com espaços nas pontas e em maiúsculas). | Aparecem Suco de caju e Suco de uva. | Conforme o esperado: apareceram Suco de caju e Suco de uva. |
| 7 | Combinar esse termo com a categoria Lanches. | Nenhum card; aviso "Nenhum produto encontrado." visível. | Conforme o esperado: nenhum card e o aviso "Nenhum produto encontrado." apareceu. |
| 8 | Limpar a busca e voltar para "Todas as categorias". | A lista completa reaparece, sem produtos duplicados. | Conforme o esperado: a lista completa voltou, sem duplicar. |
| 9 | Digitar um nome, ocultar o formulário e reabri-lo. | O texto digitado continua no campo. | Conforme o esperado: o texto continuou no campo. |
| 10 | Editar um produto inicial, alterar um dado e salvar. | Formulário preenchido e modo de edição identificado; após salvar, mesmo ID e mesma quantidade de registros. | Conforme o esperado: modo de edição indicado; após salvar, mesmo ID e mesma quantidade. |
| 11 | Editar um produto, alterar o nome e clicar em Cancelar edição. | Os dados originais continuam no array e no card. | Conforme o esperado: os dados originais continuaram no card. |
| 12 | Excluir um produto pelo modal: primeiro cancelar, depois confirmar. | Cancelar mantém o registro; confirmar remove somente aquele ID. | Conforme o esperado: cancelar manteve o produto; confirmar removeu só aquele ID. |
| 13 | Cadastrar dois produtos com o mesmo nome; editar um e excluir o outro. | Cada ação afeta apenas o produto do ID escolhido. | Conforme o esperado: cada ação afetou só o produto do ID escolhido. |
| 14 | Com uma busca ativa, mudar um produto de Bebidas para outra categoria. Em seguida, excluir um produto que esteja em edição. | O contador específico diminui em 1; ao excluir o produto em edição, o modo de edição termina e o formulário é limpo. | Conforme o esperado: o contador de bebidas diminuiu 1 e o modo de edição terminou com o formulário limpo. |
| 15 | Excluir todos os produtos e cadastrar outro. | Total 0, exibidos 0, contador 0 e aviso visível; o novo produto recebe ID maior que todos os anteriores. | Conforme o esperado: tudo zerado com o aviso; o novo produto recebeu ID maior que os anteriores. |
| 16 | Testar em 375 px e 1280 px, usando teclado, navbar e modal. | Conteúdo legível, ações acessíveis pelo teclado e nenhuma rolagem horizontal causada pelo layout. | Conforme o esperado: legível nas duas larguras, navbar e modal pelo teclado, sem rolagem horizontal. |

### Testes da ficha (Projeto 03)

| # | Ação | Resultado esperado | Resultado observado |
|---|---|---|---|
| 1 | Com "Todas as categorias", buscar " SUCO " (com espaços e em maiúsculas). | Aparecem Suco de caju e Suco de uva; exibidos: 2. | Conforme o esperado: os dois sucos apareceram; exibidos 2. |
| 2 | Manter a busca e selecionar Lanches. | Nenhum card; aparece "Nenhum produto encontrado.". | Conforme o esperado: nenhum card e o aviso apareceu. |
| 3 | Corrigir os filtros (limpar a busca e voltar para Todas). | Os produtos reaparecem. | Conforme o esperado: os produtos reapareceram. |
| 4 | Conferir o card de Sanduíche natural (ID 3). | R$ 12,00 com 25% de desconto: preço final R$ 9,00. | Conforme o esperado: preço final R$ 9,00. |
| 5 | Tentar cadastrar com o campo Sabor ou recheio vazio e, depois, só com 1 letra. | Erro junto ao campo Sabor ou recheio e nenhum cadastro. | Conforme o esperado: erro no campo Sabor ou recheio e nada cadastrado. |
