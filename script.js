const botoes = document.querySelectorAll("button");
botoes.forEach(function (botao) {
    let curtiu = false;
    botao.addEventListener("click", botaoClicado);
    function botaoClicado() {
        let texto = botao.querySelector("span")
        if (curtiu === false) {
            texto.textContent++;
            curtiu = true;

        } else {
            texto.textContent--;
            curtiu = false;
        }

    }
}
)

const btnTemaEscuro = document.querySelector(".botao-tema-escuro")

btnTemaEscuro.addEventListener("click", MudarTema)

function MudarTema() {
    const corpo = document.body
    if (corpo.classList.contains("tema-escuro")) {
        corpo.classList.remove("tema-escuro")
    } else {
        corpo.classList.add("tema-escuro")
    }
}

const btnTopo = document.querySelector(".botao-topo")

btnTopo.addEventListener("click", Topo)

function Topo() {
    const corpo = document.body
    window.scrollTo(0,0);
}

