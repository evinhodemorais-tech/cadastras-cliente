function escapeHtml(str) {
    return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

export const criarItemCliente = (cliente, onExcluir) => {
    const li = document.createElement("li");
    li.dataset.id = cliente._id || "";

    const span = document.createElement("span");
    span.innerHTML = `<b>${escapeHtml(cliente.nome)}</b> - ${escapeHtml(cliente.email)}`;

    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = "Excluir";
    botao.addEventListener("click", () => onExcluir(cliente._id));

    li.appendChild(span);
    li.appendChild(botao);
    return li;
};

export const validarCampos = (nome, email) => {
    return nome.trim() !== "" && email.trim() !== "";
};

export const renderizarLista = (clientes, container, onExcluir) => {
    container.innerHTML = "";
    clientes.forEach(c => container.appendChild(criarItemCliente(c, onExcluir)));
};
