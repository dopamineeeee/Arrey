import { produtos } from "./produtos.js";

const elemento = {
    btncurva: document.querySelectorAll(".btncurva"),
    containerdisplay: document.querySelector("#containerdisplay"),
};

console.log(elemento.containerdisplay);

elemento.btncurva.forEach((item)=>{
    item.addEventListener('click' , (evento)=>{
        //console.log(evento.target.id);
        listarprodutosporcurvaabc(evento.target.id);
    });
});

function listarprodutosporcurvaabc(curva){
  let produtosfiltrados = produtos.filter((produto)=> produto.curva_abc === curva);
  //console.table(produtosfiltrados);
  inserirdadoscurvaabc(produtosfiltrados);
}

function inserirdadoscurvaabc(dados) {
    // Cria um objeto para gerar os paragrafos (Ainda sem dados - PURO!)
    let colunasGRID = {
        id: document.createlement("p"),
        nome: document.createElement("p"),
        preco_venda: document.createElement("p"),
        estoque: document.createElement("p"),
    };
    // Definindo o valor que cada paragrafo terá (exmeplo: ID, nome, preço, estoque)
    colunasGRID.id.innerText = "ID";
    colunasGRID.nome.innerText = "NOME";
    colunasGRID.preco_venda.innerText = "PREÇO VENDA";
    colunasGRID.estoque.innerText = "Estoque";

    elemento.containerdisplay.append(colunasGRID.id, colunasGRID.nome, colunasGRID.preco_venda, colunasGRID.estoque)

}
