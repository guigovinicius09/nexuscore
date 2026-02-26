const btn = document.getElementById("btnEnviar");
const input = document.getElementById("pdfInput");
const listaContainer = document.getElementById("listaCompromissos");

async function carregarCompromissos() {
  if (!listaContainer) return;
  try {
    const resposta = await fetch("http://localhost:3000/compromissos");
    if (!resposta.ok) throw new Error("Erro ao buscar dados do servidor.");
    const dados = await resposta.json();

    if (dados.length === 0) {
      listaContainer.innerHTML = "<p>Nenhum compromisso encontrado.</p>";
      return;
    }

    let html = `<table border="1" style="width:100%; border-collapse: collapse; margin-top:20px;">
                <tr style="background:#eee"><th>Arquivo</th><th>Descrição</th><th>Vencimento</th><th>Valor</th></tr>`;
    dados.forEach((item) => {
      html += `<tr>
                <td>${item.nome_arquivo}</td>
                <td>${item.descricao}</td>
                <td>${item.data_vencimento}</td>
                <td>R$ ${Number(item.valor).toFixed(2)}</td>
              </tr>`;
    });
    listaContainer.innerHTML = html + "</table>";
  } catch (erro) {
    console.error("⚠️ Erro ao carregar lista:", erro.message);
    listaContainer.innerHTML =
      "<p style='color:red'>Servidor offline ou erro de conexão.</p>";
  }
}

btn.addEventListener("click", async () => {
  if (!input.files[0]) return alert("Selecione um PDF!");

  btn.innerText = "IA Analisando...";
  btn.disabled = true;

  const formData = new FormData();
  formData.append("meuPdf", input.files[0]);

  try {
    const resposta = await fetch("http://localhost:3000/upload", {
      method: "POST",
      body: formData,
    });

    const resultado = await resposta.json();

    if (resposta.ok) {
      alert("Triagem concluída!");
      carregarCompromissos();
    } else {
      alert("Erro na IA: " + (resultado.erro || "Verifique o console"));
    }
  } catch (erro) {
    alert("Erro de conexão. O servidor (node server.js) está rodando?");
  } finally {
    btn.innerText = "Enviar";
    btn.disabled = false;
  }
});

// Inicialização
carregarCompromissos();
