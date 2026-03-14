const botao = document.getElementById('btnentrar');

botao.addEventListener('mouseover', function() {
    botao.style.backgroundColor = '#45a049';
});

botao.addEventListener('mouseout', function() {
    botao.style.backgroundColor = '#4CAF50';
});

botao.addEventListener('mousedown', function() {
    botao.style.backgroundColor = '#3e8e41';
});

botao.addEventListener('mouseup', function() {
    botao.style.backgroundColor = '#45a049';
});