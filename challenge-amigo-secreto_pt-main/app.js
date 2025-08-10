let amigos = [];

function adicionarAmigo() {
  // pega os dados do input
  const input = document.getElementById("amigo");
  const nome = input.value.trim();

  // verifica se o nome é vazio
  if (nome === "") {
    alert("Por favor, insira um nome.");
    return;
  }

  // verifica se ja tem esse nome no array
  if (amigos.indexOf(nome) === -1) {
    // adiciona nome no array amigos
    amigos.push(nome);
  } else {
    alert(`O nome: ${nome} já está cadastrado`);

    // limpar input nome
    input.value = "";
    return;
  }

  // limpar input nome
  input.value = "";

  atualizarLista();
}

function atualizarLista() {
  const listaUl = document.getElementById("listaAmigos");
  listaUl.innerHTML = "";

  amigos.forEach((amigo) => {
    console.log(amigo);

    const li = document.createElement("li");
    li.textContent = amigo;
    listaUl.appendChild(li);
  });
}

function sortearAmigo() {
  const resultado = document.getElementById("resultado");
  resultado.innerHTML = "";

  const listaUl = document.getElementById("listaAmigos");
  listaUl.innerHTML = "";

  if (amigos.length === 0) {
    alert("Adicione pelo menos um amigo!");
    return;
  }

  const sorteado = amigos[Math.floor(Math.random() * amigos.length)];

  const item = document.createElement("li");
  item.textContent = `🎉 O amigo secreto é: ${sorteado}`;
  resultado.appendChild(item);

  // limpar array amigos
  amigos = [];
}
