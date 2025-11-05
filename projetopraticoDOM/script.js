const btn = document.getElementById("btnMostrar");
const slider = document.getElementById("humor");
const mensagem = document.getElementById("mensagem");
const emoji = document.getElementById("emoji");

const emojis = ["😁", "😐", "😢", "😡"];

btn.addEventListener("click", function () {
    const valor = parseInt(slider.value);

    switch (valor) {
        case 0:
            mensagem.textContent = "Ficamos felizes que você está bem!";
            document.body.style.backgroundColor = "yellow";
            break;
        case 1:
            mensagem.textContent = "Que seu dia melhore 200%";
            document.body.style.backgroundColor = "gray";
            break;
        case 2:
            mensagem.textContent = "Dias tristes fazem parte da vida, e é importante entender que esses momentos são uma parte natural da experiência humana.";
            document.body.style.backgroundColor = "blue";
            break;
        case 3:
            mensagem.textContent = "Respeite seus próprios limites. Quando estiver irritado e ansioso, ame o silêncio.";
            document.body.style.backgroundColor = "lightblue";
            break;
        default:
            mensagem.textContent = "Escolha um humor!";
    }
});

slider.addEventListener("input", () => {
    emoji.textContent = emojis[slider.value];
});
