// Elementos HTML
const $list = document.getElementById('list');
const $error = document.getElementById('error');
const $spinner = document.getElementById('spinner');

const form = document.getElementById("postForm");
const output = document.getElementById("output");

const API = 'https://dummyjson.com/products'; // API pública de testes

function showSpinner(show) {
    $spinner.style.display = show ? 'inline' : 'none';
    $spinner.textContent = "Salvo"
}

function showError(msg) {
    $error.textContent = msg || ''

}


// Função para exibir os posts
function renderPosts(posts) {
    // InnerHTML para modificar o elemento
    // .map transforma o JSON em HTML
    // for carro in carros é igual a posts.map(p=>
    $list.innerHTML = posts.products.map(produto => `
    <div class="card bg-dark text-white">
      <strong>#${produto.title} — ${produto.category} </strong>
      <p>Preço - ${produto.price}</p>
      <p>Avaliação - ${produto.rating}</p>
      <p>Estoque - ${produto.stock}</p>
      <img src="${produto.thumbnail}" alt="img" width="100vw">
    </div>
  `).join('');
}

// função assincrona que carrega os posts
async function getProducts() {
    showError('');
    // setInterval(() => {
    //   $list.innerHTML = 'carregando...'
    // }, 1000);
    // Para parar: clearInterval(intervalo);
    try {
        // fazendo uma requisição GET
        const res = await fetch(`${API}`);

        // verifica se ocorreu algum erro na API
        if (!res.ok) {
            throw new Error(`Erro HTTP ${res.status}`);
        }

        // aguarda o retorno da API
        const data = await res.json();

        // chama a função para exibir o resultado
        renderPosts(data);

    } catch (err) {
        showError(err.message ?? 'Falha ao buscar dados');
    }
}

