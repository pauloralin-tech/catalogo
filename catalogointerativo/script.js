
const produtos = [
    { nome: "Camiseta Azul", preco: 79.90, imagem: "https://via.placeholder.com/200x150/007bff/ffffff?text=Camiseta+Azul" },
    { nome: "Tênis Esportivo", preco: 249.90, imagem: "https://via.placeholder.com/200x150/555555/ffffff?text=Tênis+Esportivo" },
    { nome: "Relógio Digital", preco: 199.90, imagem: "https://via.placeholder.com/200x150/000000/ffffff?text=Relógio" },
    { nome: "Jaqueta Jeans", preco: 159.90, imagem: "https://via.placeholder.com/200x150/3366ff/ffffff?text=Jaqueta+Jeans" },
    { nome: "Boné Preto", preco: 59.90, imagem: "https://via.placeholder.com/200x150/222222/ffffff?text=Boné+Preto" }
  ];
  

  let ordemCrescente = true;
  let produtosAtuais = [...produtos]; 
  

  function exibirProdutos(lista) {
    const container = document.getElementById("produtos");
    const mensagem = document.getElementById("mensagem");
  
    
    container.innerHTML = "";
    mensagem.textContent = "";
  
 
    if (lista.length === 0) {
      mensagem.textContent = "Nenhum produto encontrado 😕";
      return;
    }
  
  
    lista.forEach(p => {
      const div = document.createElement("div");
      div.classList.add("produto");
      div.innerHTML = `
        <img src="${p.imagem}" alt="${p.nome}">
        <h3>${p.nome}</h3>
        <p>R$ ${p.preco.toFixed(2)}</p>
      `;
      container.appendChild(div);
    });
  }
  

  function buscarProdutos() {
    const termo = document.getElementById("campoBusca").value.toLowerCase();
    const resultado = [];
  

    for (let i = 0; i < produtos.length; i++) {
      if (produtos[i].nome.toLowerCase().includes(termo)) {
        resultado.push(produtos[i]);
      }
    }
  
   
    produtosAtuais = resultado;
    exibirProdutos(produtosAtuais);
  }
  

  function ordenarPorNome() {
    const lista = [...produtosAtuais]; 
    const n = lista.length;
  
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        const condicao = ordemCrescente
          ? lista[j].nome > lista[j + 1].nome
          : lista[j].nome < lista[j + 1].nome;
  
        if (condicao) {
          // troca de posição (swap)
          [lista[j], lista[j + 1]] = [lista[j + 1], lista[j]];
        }
      }
    }
  
    
    ordemCrescente = !ordemCrescente;
  
    
    produtosAtuais = lista;
    exibirProdutos(lista);
  }
  
  
  function ordenarPorPreco() {
   
    produtosAtuais.sort((a, b) => 
      ordemCrescente ? a.preco - b.preco : b.preco - a.preco
    );
  
    
    ordemCrescente = !ordemCrescente;
  

    exibirProdutos(produtosAtuais);
  }
  

  exibirProdutos(produtos);
  