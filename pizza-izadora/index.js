window.onload = function () {
    alert("Bem-vindo(a) à FastMacchina!");
};

const botoes = document.querySelectorAll(".botao");

botoes.forEach(botao => {
    botao.addEventListener("click", () => {
        console.log("Botão clicado:", botao.textContent);
    });
});