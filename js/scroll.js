window.addEventListener('scroll', firstObject);

function firstObject(){
    var reveals = document.querySelectorAll('.firstObject');

    for(var i = 0; i < reveals.length; i++){
        var windowheight = window.innerHeight;
        var revealtop = reveals[i].getBoundingClientRect().top;
        var revealpoint = 20;

        if (revealtop * 1 < windowheight - revealpoint){
            reveals[i].classList.add('active');
        }

        else{
            reveals[i].classList.remove('active');
        }
    }

    var secondObject = document.querySelector('.secondObject');
    var secondObjectTop = secondObject.getBoundingClientRect().top;
    var secondObjectRevealPoint = 1;
  
    if (secondObjectTop * 0.85 < windowheight - secondObjectRevealPoint) {
      secondObject.classList.add('active');
    } else {
      secondObject.classList.remove('active');
    }

    var thirdObject = document.querySelector('.thirdObject');
    var thirdObjectTop = thirdObject.getBoundingClientRect().top;
    var thirdObjectRevealPoint = 10;
  
    if (thirdObjectTop * 0.8 < windowheight - thirdObjectRevealPoint) {
      thirdObject.classList.add('active');
    } else {
      thirdObject.classList.remove('active');
    }

    var fourthObject = document.querySelector('.fourthObject');
    var fourthObjectTop = fourthObject.getBoundingClientRect().top;
    var fourthObjectRevealPoint = 30;
  
    if (fourthObjectTop * 0.8 < windowheight - fourthObjectRevealPoint) {
      fourthObject.classList.add('active');
    } else {
      fourthObject.classList.remove('active');
    }
}
