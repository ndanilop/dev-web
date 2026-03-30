// ── VERSÃO SIMPLIFICADA ──

// Lista de produtos em memória
let produtos = [];

// Referências aos elementos
const formProduto   = document.getElementById('form-produto');
const inputNome     = document.getElementById('nome');
const inputCategoria = document.getElementById('categoria');
const inputPreco    = document.getElementById('preco');
const mensagemErro  = document.getElementById('erro');
const gradeProdutos = document.getElementById('grade-produtos');
const estadoVazio   = document.getElementById('estado-vazio');

const totalItens    = document.getElementById('total-itens');
const valorTotal    = document.getElementById('valor-total');
const precoMedio    = document.getElementById('preco-medio');

// Formata número como moeda BRL
function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Atualiza as métricas calculadas
function atualizarMetricas() {
  const quantidade = produtos.length;
  const total = produtos.reduce((soma, p) => soma + p.preco, 0);
  const media = quantidade > 0 ? total / quantidade : 0;

  totalItens.textContent = quantidade;
  valorTotal.textContent = formatarMoeda(total);
  precoMedio.textContent = formatarMoeda(media);
}

// Renderiza os cards na grade
function renderizarProdutos() {
  // Remove todos os cards existentes
  const cardsAtuais = gradeProdutos.querySelectorAll('.card-produto');
  cardsAtuais.forEach(card => card.remove());

  if (produtos.length === 0) {
    estadoVazio.style.display = 'block';
    return;
  }

  estadoVazio.style.display = 'none';

  produtos.forEach(produto => {
    const card = document.createElement('div');
    card.className = 'card-produto';
    card.setAttribute('data-id', produto.id);

    card.innerHTML = `
      <span class="card-categoria">${produto.categoria}</span>
      <span class="card-nome">${produto.nome}</span>
      <span class="card-preco">${formatarMoeda(produto.preco)}</span>
      <button class="btn-remover" data-id="${produto.id}">Remover</button>
    `;

    gradeProdutos.appendChild(card);
  });
}

// Adiciona produto e atualiza a interface
function adicionarProduto(nome, categoria, preco) {
  produtos.push({
    id: Date.now(),
    nome,
    categoria,
    preco
  });

  renderizarProdutos();
  atualizarMetricas();
}

// Remove produto pelo ID e atualiza a interface
function removerProduto(id) {
  produtos = produtos.filter(p => p.id !== id);
  renderizarProdutos();
  atualizarMetricas();
}

// Captura o envio do formulário
formProduto.addEventListener('submit', function(evento) {
  evento.preventDefault();

  const nome      = inputNome.value.trim();
  const categoria = inputCategoria.value.trim();
  const preco     = parseFloat(inputPreco.value);

  // Validação básica
  if (!nome || !categoria) {
    mensagemErro.textContent = 'Preencha o nome e a categoria.';
    return;
  }
  if (isNaN(preco) || preco < 0) {
    mensagemErro.textContent = 'Informe um preço válido.';
    return;
  }

  mensagemErro.textContent = '';
  adicionarProduto(nome, categoria, preco);

  // Limpa o formulário após inserção bem-sucedida
  formProduto.reset();
  inputNome.focus();
});

// Delegação de evento para os botões de remoção
gradeProdutos.addEventListener('click', function(evento) {
  const botao = evento.target.closest('.btn-remover');
  if (!botao) return;

  const id = Number(botao.getAttribute('data-id'));
  removerProduto(id);
});