window.addEventListener('scroll', firstObject);

window.addEventListener('scroll', firstObject);

function firstObject() {
  var reveals = document.querySelectorAll('.first-object');

  for (var i = 0; i < reveals.length; i++) {
    var windowheight = window.innerHeight;
    var revealtop = reveals[i].getBoundingClientRect().top;
    var revealpoint = 20;

    if (revealtop * 1 < windowheight - revealpoint) {
      reveals[i].classList.add('active');
      var backgroundElement = document.querySelector('.background');
      if (backgroundElement) {
        backgroundElement.style.transition = 'opacity 1s';
        backgroundElement.style.opacity = 0;
      }
    } else {
      reveals[i].classList.remove('active');
      var backgroundElement = document.querySelector('.background');
      if (backgroundElement) {
        backgroundElement.style.transition = 'opacity 1s';
        backgroundElement.style.opacity = .25;
      }
    }
  }


  var secondObject = document.querySelector('.second-object');
  var secondObjectTop = secondObject.getBoundingClientRect().top;
  var secondObjectRevealPoint = 50;

  if (secondObjectTop * 1 < windowheight - secondObjectRevealPoint) {
    secondObject.classList.add('active');
  } else {
    secondObject.classList.remove('active');
  }

  var thirdObject = document.querySelector('.third-object');
  var thirdObjectTop = thirdObject.getBoundingClientRect().top;
  var thirdObjectRevealPoint = 10;

  if (thirdObjectTop * 0.8 < windowheight - thirdObjectRevealPoint) {
    thirdObject.classList.add('active');
  } else {
    thirdObject.classList.remove('active');
  }

  var fourthObject = document.querySelector('.fourth-object');
  var fourthObjectTop = fourthObject.getBoundingClientRect().top;
  var fourthObjectRevealPoint = 30;

  if (fourthObjectTop * 1 < windowheight - fourthObjectRevealPoint) {
    fourthObject.classList.add('active');
  } else {
    fourthObject.classList.remove('active');
  }
}