import { produtos } from "./produtos.js";
//console.table(produtos);

/* ****************************** INSTRUÇÕES ******************************* 

1- Importe o array de produtos do arquivo "produtos.js" para o arquivo "exercicios.js" para realizar as operações necessárias. 
2- Todas as soluções devem ser implementadas utilizando FUNÇÕES (com ou sem parâmetros, de acordo com a necessidade).
3- Ao finalizar os exercícios, você deve criar um repositório público no Github chamado "arrays" e enviar o link no grupo do WhatsApp ou através do email: tiago.guimaraes@sp.senai.br

Data da entrega: até 19/03/2026 */

// ******************************** CENÁRIO *******************************

/* O supermercado Care4 deseja implementar um sistema de gerenciamento de estoque para otimizar suas operações. O sistema deve ser capaz de listar os produtos com base em sua rotatividade (alta, média ou baixa) e curva ABC (A, B ou C). Além disso, o sistema deve identificar quais produtos precisam ser repostos com base em critérios específicos, como rotatividade alta e curva ABC A. O objetivo é garantir que os produtos mais importantes estejam sempre disponíveis para os clientes, evitando faltas e otimizando o espaço de armazenamento.

******************************** Critérios para reposição *******************************
 
- Produtos de alta rotatividade e curva ABC A: Estoque mínimo: 100 unidades.
- Produtos de alta rotatividade e curva ABC B: Estoque mínimo: 80 unidades.
- Produtos de alta rotatividade e curva ABC C: Estoque mínimo: 50 unidades.

- Produtos de média rotatividade e curva ABC A: Estoque mínimo: 80 unidades.
- Produtos de média rotatividade e curva ABC B: Estoque mínimo: 60 unidades.
- Produtos de média rotatividade e curva ABC C: Estoque mínimo: 30 unidades.

- Produtos de baixa rotatividade e curva ABC A: Estoque mínimo: 50 unidades.
- Produtos de baixa rotatividade e curva ABC B: Estoque mínimo: 30 unidades.
- Produtos de baixa rotatividade e curva ABC C: Estoque mínimo: 10 unidades.

*/

// ******************************** EXERCÍCIOS *******************************

// 1- Crie uma função que liste todos id's e os nomes dos produtos em estoque.

function pegarNomeEId(produtos) {
  return produtos.map(produto => ({
    id: produto.id,
    nome: produto.nome
  }));
}

const resultado = pegarNomeEId(produtos);
console.table(resultado);

// 2- Crie uma função que liste todos os produtos em estoque, de acordo com a curva ABC (A, B ou C) selecionada pelo usuário.

function listarprodutosporcurvaabc(curva){
  let produtosfiltrados= produtos.filter((produto)=> produto.curva_abc === curva);
  console.table(produtosfiltrados);
}

// 3- Crie uma função que liste todos os produtos em estoque, de acordo com a rotatividade selecionada pelo usuário.

function listarProdutosPorRotatividade(rotatividade) {
  let produtoRotatividade = produtos.filter(produto => produto.rotatividade === rotatividade.toLowerCase());
  return produtoRotatividade;
}

console.table(listarProdutosPorRotatividade("baixa"));

// 4- Crie uma função que liste todos os produtos com base na seleção de rotatividade (alta, média ou baixa) e curva ABC (A, B ou C) pelo usuário.

function listarcurvarotavatividade(rotatividade, curvaABC) {
  let selecaoprodutos = produtos.filter((produto) => produto.rotatividade === rotatividade && produto.curva_abc === curvaABC);

  return selecaoprodutos;

}

console.table(listarcurvarotavatividade("alta", "C"));

// 5- Crie uma função que identifique quais produtos precisam ser repostos com base nos critérios de rotatividade e curva ABC mencionados acima.



// 6- Crie uma função que calcule o valor total do estoque, considerando o preço de compra e a quantidade em estoque de cada produto.

// 7- Crie uma função que aplique um desconto de 10% no preço de venda de todos os produtos de baixa rotatividade e curva C e exiba a nova lista de produtos com os preços atualizados.

function promocaocurvacbaixa() {
  let selecaoprodutos = produtos
  .filter((produto) => produto.rotatividade === "baixa" && produto.curva_abc === "c")
  .map((produto) =>({
    ...produto, desconto: produto.preco_venda * 0.9
  }));

  return selecaoprodutos;
}


// 8- Crie uma função que permita ao usuário adicionar um novo produto ao estoque, solicitando as informações necessárias (nome, preço de compra, preço de venda, quantidade em estoque, rotatividade e curva ABC).

function adicionarnovoproduto(novoproduto){

produtos.push(novoproduto)
console.log("Produto adicionado com sucesso!");
console.table(produtos);

}

adicionarnovoproduto({
  id: produtos.length + 1,
   nome: "crepe",
    preco_venda : 10,
     preco_compra: 5,
      quantidade_estoque: 100,
       rotatividade: "alta",
        curva_abc: "A"});



// 9- Crie uma função que permita ao usuário remover um produto do estoque, solicitando o id a ser removido.

function deletarprodutoid(id){

let produtobuscado = produtos.find((produto) => produto.id === id);
return produtobuscado;

}

console.table(deletarprodutoid(48));
// 10- Crie uma função que permita ao usuário atualizar as informações de um produto existente no estoque, solicitando o id do produto e as novas informações a serem atualizadas.