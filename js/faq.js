const items = document.querySelectorAll('.faq button');

function toggleAccordion() {
  const itemToggle = this.getAttribute('aria-expanded');

  for (i = 0; i < items.length; i++) {
    items[i].setAttribute('aria-expanded', 'false');
    const icon = items[i].querySelector('.icon');
    if (icon) {
      icon.style.transition = 'transform 0.3s';
      icon.style.transform = 'rotate(0deg)';
    }
  }

  if (itemToggle == 'false') {
    this.setAttribute('aria-expanded', 'true');
    const icon = this.querySelector('.icon');
    if (icon) {
      icon.style.transition = 'transform 0.3s';
      const currentTransform = getComputedStyle(icon).getPropertyValue('transform');
      const match = currentTransform.match(/rotate\((\d+)deg\)/);
      const currentRotation = match ? parseFloat(match[1]) : 0;
      const newRotation = currentRotation + 90;
      icon.style.transform = `rotate(${newRotation}deg)`;
    }
  }
}

items.forEach((item) => item.addEventListener('click', toggleAccordion));