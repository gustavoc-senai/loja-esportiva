// JS completo com Tamanho, Cor e Quantidade

let carrinho = [];
let total = 0;
let produtoSelecionado;

const itensCarrinhoEl = document.getElementById('itens-carrinho');
const totalCarrinhoEl = document.getElementById('total-carrinho');
const carrinhoCount = document.getElementById('carrinho-count');

const modal = document.getElementById('modal');
const modalNome = document.getElementById('modal-nome');
const modalDescricao = document.getElementById('modal-descricao');
const modalPreco = document.getElementById('modal-preco');

const tamanhoEl = document.getElementById('tamanho');
const labelTamanho = document.getElementById('label-tamanho');
const corEl = document.getElementById('cor');
const labelCor = document.getElementById('label-cor');
const quantidadeEl = document.getElementById('quantidade');

const modalCarrinho = document.getElementById('modal-carrinho');
const totalPagamentoEl = document.getElementById('total-pagamento');
const modalPagamento = document.getElementById('modal-pagamento');

// Abrir modal detalhes
document.querySelectorAll('.detalhes-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        produtoSelecionado = e.target.closest('.produto');
        modalNome.textContent = produtoSelecionado.dataset.nome;
        modalDescricao.textContent = produtoSelecionado.dataset.descricao;
        modalPreco.textContent = 'R$ ' + parseFloat(produtoSelecionado.dataset.preco).toFixed(2);

        tamanhoEl.innerHTML = '';
        corEl.innerHTML = '';
        quantidadeEl.value = 1;

        const categoria = produtoSelecionado.dataset.categoria;

        if(categoria === 'calcado'){
            labelTamanho.style.display='block';
            tamanhoEl.style.display='block';
            [36,37,38,39,40,41,42,43,44].forEach(n=>{ const opt=document.createElement('option'); opt.value=n; opt.textContent=n; tamanhoEl.appendChild(opt); });
        } else if(categoria === 'camisa'){
            labelTamanho.style.display='block';
            tamanhoEl.style.display='block';
            ['P','M','G','GG'].forEach(n=>{ const opt=document.createElement('option'); opt.value=n; opt.textContent=n; tamanhoEl.appendChild(opt); });
        } else{
            labelTamanho.style.display='none';
            tamanhoEl.style.display='none';
        }

        // cores
        labelCor.style.display='block';
        corEl.style.display='block';
        ['Preto','Branco','Vermelho','Azul','Verde'].forEach(c=>{ const opt=document.createElement('option'); opt.value=c; opt.textContent=c; corEl.appendChild(opt); });

        modal.style.display='flex';
    });
});

// Fechar modais
document.querySelector('.close').addEventListener('click', ()=> modal.style.display='none');
document.querySelector('.close-carrinho').addEventListener('click', ()=> modalCarrinho.style.display='none');
document.querySelector('.close-pagamento').addEventListener('click', ()=> modalPagamento.style.display='none');
document.getElementById('carrinho-btn').addEventListener('click', ()=> modalCarrinho.style.display='flex');

// Adicionar ao carrinho
document.getElementById('add-carrinho-btn').addEventListener('click', ()=>{
    const nome = produtoSelecionado.dataset.nome;
    const preco = parseFloat(produtoSelecionado.dataset.preco);
    const imagem = produtoSelecionado.querySelector('img').src;
    const quantidade = parseInt(quantidadeEl.value);
    const tamanho = tamanhoEl.value || 'Único';
    const cor = corEl.value || 'Padrão';

    carrinho.push({nome, preco, imagem, quantidade, tamanho, cor});
    total += preco * quantidade;
    carrinhoCount.textContent=carrinho.length;
    modal.style.display='none';
    atualizarCarrinho();
});

function atualizarCarrinho(){
    itensCarrinhoEl.innerHTML='';
    totalCarrinhoEl.textContent=total.toFixed(2);
    carrinho.forEach((item,index)=>{
        const div=document.createElement('div');
        div.classList.add('item-carrinho');
        const img=document.createElement('img'); img.src=item.imagem;
        const info=document.createElement('div'); info.classList.add('item-info'); 
        info.innerHTML=`<span>${item.nome}</span>
                        Tamanho: ${item.tamanho} <br>
                        Cor: ${item.cor} <br>
                        Quantidade: ${item.quantidade} <br>
                        R$ ${(item.preco*item.quantidade).toFixed(2)}`;
        const btn=document.createElement('button'); btn.textContent='Remover';
        btn.onclick=()=>{
            total -= item.preco*item.quantidade;
            carrinho.splice(index,1);
            carrinhoCount.textContent=carrinho.length;
            atualizarCarrinho();
        };
        div.appendChild(img); div.appendChild(info); div.appendChild(btn);
        itensCarrinhoEl.appendChild(div);
    });
}

// Finalizar compra
document.getElementById('finalizar-compra-btn').addEventListener('click', ()=>{
    if(carrinho.length===0) return alert("Carrinho vazio!");
    modalCarrinho.style.display='none';
    modalPagamento.style.display='flex';
    totalPagamentoEl.textContent = total.toFixed(2);
});

// Pagamento
document.getElementById('form-pagamento').addEventListener('submit',(e)=>{
    e.preventDefault();
    alert('Pagamento realizado com sucesso!');
    carrinho=[]; total=0; carrinhoCount.textContent=0;
    atualizarCarrinho();
    modalPagamento.style.display='none';
});

// Busca e filtro
const searchEl=document.getElementById('search');
const filtroEl=document.getElementById('filtro-categoria');
const produtos=document.querySelectorAll('.produto');

function filtrarProdutos(){
    const termo=searchEl.value.toLowerCase();
    const categoria=filtroEl.value;
    produtos.forEach(prod=>{
        const nome=prod.dataset.nome.toLowerCase();
        const cat=prod.dataset.categoria;
        if(nome.includes(termo) && (categoria==='todos' || categoria===cat)) prod.style.display='block';
        else prod.style.display='none';
    });
}

searchEl.addEventListener('input',filtrarProdutos);
filtroEl.addEventListener('change',filtrarProdutos);
