export class Cliente {
  constructor(nome, email, id = null) {
    this.nome = nome;
    this.email = email;
    this._id = id;
  }
}

export class ClienteService {
  constructor(apiUrl) {
    this.apiUrl = apiUrl;
  }

  async listar() {
    try {
      const res = await fetch(this.apiUrl);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const dados = await res.json();
      return dados.map(c => new Cliente(c.nome, c.email, c._id));
    } catch (err) {
      console.error("Erro listar:", err);
      return [];
    }
  }

  async adicionar(cliente) {
    try {
      // envio apenas dos campos necessários (evita enviar _id:null)
      const payload = { nome: cliente.nome, email: cliente.email };
      const res = await fetch(this.apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      console.error("Erro adicionar:", err);
      throw err;
    }
  }

  async excluir(id) {
    try {
      const res = await fetch(`${this.apiUrl}/${id}`, { method: "DELETE" });
      if (!res.ok && res.status !== 200 && res.status !== 204) throw new Error(`HTTP ${res.status}`);
      return true;
    } catch (err) {
      console.error("Erro excluir:", err);
      throw err;
    }
  }
}
