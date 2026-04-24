
const form = document.getElementById('formOrcamento');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const telefone = document.getElementById('telefone').value;
    const matricula = document.getElementById('matricula').value || "Não informada";
    const servico = document.getElementById('servico').value;
    const mensagem = document.getElementById('mensagem').value;

    const textoSaudacao = `Olá João Silva! Gostaria de um orçamento.`;
    const detalhes = `*Nome:* ${nome}%0A*Telefone:* ${telefone}%0A*Veículo:* ${matricula}%0A*Serviço:* ${servico}%0A*Problema:* ${mensagem}`;
    
    const urlWhatsapp = `https://wa.me/351910803668?text=${encodeURIComponent(textoSaudacao)}%0A%0A${detalhes}`;

    window.open(urlWhatsapp, '_blank');

    form.reset();
    alert("A abrir o seu WhatsApp para concluir o envio...");
});

const somClique = new Audio('audio/click.wav'); 

const minhaMusica = document.getElementById('musicaFundo');
const btnMusica = document.getElementById('btnMusica');

function toggleMusica() {
    if (minhaMusica.paused) {
        minhaMusica.play();
        btnMusica.innerText = "🔊 Música: ON";
        btnMusica.classList.replace('btn-outline-secondary', 'btn-primary');
    } else {
        minhaMusica.pause();
        btnMusica.innerText = "🔈 Música: OFF";
        btnMusica.classList.replace('btn-primary', 'btn-outline-secondary');
    }
}

function tocarSom() {
    somClique.currentTime = 0; 
}
