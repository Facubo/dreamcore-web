window.addEventListener('scroll', firstObject);

function firstObject() {
  var reveals = document.querySelectorAll('.first-object');

  for (var i = 0; i < reveals.length; i++) {
    var windowheight = window.innerHeight;
    var revealtop = reveals[i].getBoundingClientRect().top;
    var revealpoint = 20;

    if (revealtop * 1 < windowheight - revealpoint) {
      reveals[i].classList.add('active');
    }

    else {
      reveals[i].classList.remove('active');
    }
  }

  var secondObject = document.querySelector('.second-object');
  var secondObjectTop = secondObject.getBoundingClientRect().top;
  var secondObjectRevealPoint = 1;

  if (secondObjectTop * 0.85 < windowheight - secondObjectRevealPoint) {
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

  if (fourthObjectTop * 0.45 < windowheight - fourthObjectRevealPoint) {
    fourthObject.classList.add('active');
  } else {
    fourthObject.classList.remove('active');
  }
}