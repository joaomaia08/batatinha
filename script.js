// Lista de produtos
const produtos = [
  { id: 1, nome: 'Liquidificador', preco: 150, img: 'https://m.media-amazon.com/images/I/71L1g-qsmtL._AC_SS230_.jpg' },
  { id: 2, nome: 'Batedeira', preco: 200, img: 'https://imgs.via.com.br/55048850/1g.jpg?imwidth=292' },
  { id: 3, nome: 'Micro-ondas', preco: 450, img: 'https://m.media-amazon.com/images/I/41AwRmHGdgL._AC_SS230_.jpg' },
  { id: 4, nome: 'Geladeira', preco: 1800, img: 'https://m.media-amazon.com/images/I/31TIDJZ8WjS._AC_SS230_.jpg' },
  { id: 5, nome: 'Fogão', preco: 1200, img: 'https://www.zema.com/ccstore/v1/images/?source=/file/v6801743781278163062/products/P44953S1ZemaS00100217160401347393.jpg' },
];

// Carrinho
let carrinho = [];

// Exibir produtos
function mostrarProdutos(lista) {
  const container = document.getElementById('listaProdutos');
  container.innerHTML = '';
  lista.forEach(prod => {
    const card = document.createElement('div');
    card.className = 'produto';
    card.innerHTML = `
      <img src="${prod.img}" alt="${prod.nome}">
      <h3>${prod.nome}</h3>
      <p>R$ ${prod.preco.toFixed(2)}</p>
      <button onclick="adicionarCarrinho(${prod.id})">Adicionar ao carrinho</button>
    `;
    container.appendChild(card);
  });
}

// Filtrar produtos
function filtrarProdutos() {
  const pesquisa = document.getElementById('pesquisa').value.toLowerCase();
  const filtrados = produtos.filter(p => p.nome.toLowerCase().includes(pesquisa));
  mostrarProdutos(filtrados);
}

// Adicionar ao carrinho
function adicionarCarrinho(id) {
  const produto = produtos.find(p => p.id === id);
  carrinho.push(produto);
  alert(`${produto.nome} adicionado ao carrinho!`);
  atualizarCarrinho();
}

// Atualizar carrinho
function atualizarCarrinho() {
  const lista = document.getElementById('itensCarrinho');
  lista.innerHTML = '';
  let total = 0;

  carrinho.forEach(p => {
    const li = document.createElement('li');
    li.textContent = `${p.nome} - R$ ${p.preco.toFixed(2)}`;
    lista.appendChild(li);
    total += p.preco;
  });

  document.getElementById('total').textContent = `Total: R$ ${total.toFixed(2)}`;
}

function abrirCarrinho() {
  document.getElementById('modalCarrinho').style.display = 'block';
}

function fecharCarrinho() {
  document.getElementById('modalCarrinho').style.display = 'none';
}

// FINALIZAR COMPRA → abre o modal de pagamento
function finalizarCompra() {
  if (carrinho.length === 0) {
    alert("Carrinho vazio!");
    return;
  }

  document.getElementById("modalCarrinho").style.display = "none";
  document.getElementById("modalPagamento").style.display = "block";

  let itens = carrinho.map(item => `${item.nome} - R$ ${item.preco}`).join("\n");
  let total = document.getElementById("total").innerText;

  let numero = "SEUNUMEROAQUI"; // COLOQUE SEU NÚMERO (somente números)
  let mensagem = encodeURIComponent("Olá! Quero finalizar o pedido:\n\n" + itens + "\n\n" + total);

  document.getElementById("linkWhatsapp").href = `https://wa.me/${numero}?text=${mensagem}`;
}

// PAGAMENTO - abas
function abrirAba(aba) {
  document.querySelectorAll(".tab-content").forEach(div => div.style.display = "none");
  document.getElementById(aba).style.display = "block";
}

function fecharPagamento() {
  document.getElementById("modalPagamento").style.display = "none";
}

// PIX
function copiarPix() {
  const chave = document.getElementById("pixChave");
  chave.select();
  navigator.clipboard.writeText(chave.value);
  alert("Chave PIX copiada!");
}

function confirmarPagamento() {
  alert("Pagamento PIX confirmado!");
  fecharPagamento();
}

// Cartão
function validarCartao() {
  let num = document.getElementById("cartaoNumero").value;
  let val = document.getElementById("cartaoValidade").value;
  let cvv = document.getElementById("cartaoCVV").value;

  if (num.length < 16 || val.length < 5 || cvv.length < 3) {
    alert("Preencha os dados corretamente!");
    return;
  }

  alert("Pagamento com cartão aprovado!");
  fecharPagamento();
}

// Iniciar
mostrarProdutos(produtos);
