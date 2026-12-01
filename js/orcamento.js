const formulario = document.querySelector("#formulario");
const inputNome = document.querySelector("#nome");
const inputQuantidade = document.querySelector("#quantidade");
const opcoesPratos = document.querySelectorAll('input[name="pratos"]');
const inputFormaPagamento = document.querySelector("#formaPagamento");
const resultado = document.querySelector("#resultado");

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = inputNome.value.trim();
  const quantidadeString = inputQuantidade.value.trim();
  const quantidade = Number(quantidadeString);
  const pratos = Array.from(opcoesPratos)
    .filter(function (opcao) {
      return opcao.checked;
    })
    .map(function (opcao) {
      return opcao.value;
  });
  const formaPagamento = inputFormaPagamento.value;

  resultado.classList.remove("d-none", "alert-success", "alert-warning");

  if (
    nome === "" ||
    quantidadeString === "" ||
    !Number.isInteger(quantidade) ||
    quantidade < 1 ||
    quantidade > 9 ||
    pratos.length === 0 ||
    formaPagamento === ""
  ) {
    resultado.textContent = "Preencha todos os campos corretamente!";
    resultado.classList.add("alert-warning");
    return;
  }

  resultado.textContent = `Pedido de ${nome} confirmado: ${quantidade} prato(s) — ${pratos.join(", ")}. Forma de pagamento: ${formaPagamento}.`;

  resultado.classList.add("alert-success");
});