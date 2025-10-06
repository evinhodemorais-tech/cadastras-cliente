import { Cliente, ClienteService } from "./classes.js";
import { validarCampos, renderizarLista } from "./utils.js";

const API_URL = "https://crudcrud.com/api/186b157502c84775bfb2da323f44ac88/clientes";
const form = document.getElementById("formCliente");
const lista = document.getElementById("listaClientes");
const nomeInput = document.getElementById("nome");
const emailInput = document.getElementById("email");
const msgBox = document.getElementById("msg");

const service = new ClienteService(API_URL);

function showMessage(text, tipo = "success", tempo = 3000) {
  if (!msgBox) return;
  msgBox.textContent = text;
  msgBox.className = `msg ${tipo}`;
  msgBox.style.display = "block";
  setTimeout(() => (msgBox.style.display = "none"), tempo);
}

async function atualizarLista() {
  try {
    const clientes = await service.listar();
    renderizarLista(clientes, lista, excluirCliente);
  } catch (err) {
    console.error(err);
    showMessage("Erro ao carregar clientes. Veja console.", "error");
  }
}

async function excluirCliente(id) {
  try {
    await service.excluir(id);
    showMessage("Cliente excluído!");
    atualizarLista();
  } catch (err) {
    console.error(err);
    showMessage("Erro ao excluir. Veja console.", "error");
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const nome = nomeInput.value;
  const email = emailInput.value;

  if (!validarCampos(nome, email)) {
    showMessage("Preencha todos os campos.", "error");
    return;
  }

  const cliente = new Cliente(nome, email);

  try {
    form.querySelector("button[type=submit]").disabled = true;
    await service.adicionar(cliente);
    showMessage("Cliente cadastrado!");
    form.reset();
    atualizarLista();
  } catch (err) {
    console.error(err);
    showMessage("Erro ao cadastrar. Veja console.", "error");
  } finally {
    form.querySelector("button[type=submit]").disabled = false;
  }
});

window.addEventListener("load", atualizarLista);
