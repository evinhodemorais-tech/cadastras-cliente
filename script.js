const API_URL = "https://crudcrud.com/api/53bf45b45b284e6bae2efb04aa53d573/clientes";

const form = document.getElementById("formCliente");
const lista = document.getElementById("listaClientes");

// Carrega os clientes ao abrir a página
window.onload = listarClientes;

// Cadastrar cliente
form.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  const novoCliente = { nome, email };

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(novoCliente)
  });

  form.reset();
  listarClientes();
});

// Listar clientes
async function listarClientes() {
  lista.innerHTML = "";
  const resposta = await fetch(API_URL);
  const clientes = await resposta.json();

  clientes.forEach(cliente => {
    const item = document.createElement("li");
    item.innerHTML = `
      <span><b>${cliente.nome}</b> - ${cliente.email}</span>
      <button onclick="excluirCliente('${cliente._id}')">Excluir</button>
    `;
    lista.appendChild(item);
  });
}

//Excluir cliente
async function excluirCliente(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
  listarClientes();
}
