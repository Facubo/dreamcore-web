document.getElementById('faq-button-').addEventListener('click', function () {
    var imagen = document.getElementById('icon');
    var rotation = (parseInt(getComputedStyle(imagen).getPropertyValue('transform').split('(')[1].split(')')[0].split(',')[1]) || 0) + 180;
    imagen.style.transform = 'rotate(' + rotation + 'deg)';
});