// Quando tiver o livro, coloque o arquivo PDF na pasta
// e preencha o nome abaixo.
const PDF_URL = "O_Que_Fica_A_Mesa_com_logo.pdf"; // Exemplo: "livro-digital.pdf"

const dialog = document.getElementById("pdfDialog");

document.getElementById("pdfButton").addEventListener("click", () => {
  if (PDF_URL) {
    window.open(PDF_URL, "_blank", "noopener,noreferrer");
  } else {
    dialog.showModal();
  }
});

document.getElementById("closeDialog").addEventListener("click", () => {
  dialog.close();
});

// Anexar foto da receita
document.getElementById("foto").addEventListener("change", (event) => {
  const file = event.target.files[0];

  document.getElementById("fileLabel").textContent = file
    ? "Foto selecionada: " + file.name
    : "Selecione uma foto.";
});

// Formulário de receitas
document.getElementById("recipeForm").addEventListener("submit", (event) => {
  event.preventDefault();

  document.getElementById("formMessage").textContent =
    "Formulário de demonstração: os dados ainda não são enviados. Para receber receitas e fotos, será necessário conectar um serviço de formulários ou backend.";
});

// Respeita a preferência por movimento reduzido
const video = document.querySelector(".hero-video");

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  video.autoplay = false;
  video.pause();
}