window.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  const container = document.querySelector(".animaTeTxt");
  
  const words = container.textContent.trim().split(/\s+/);
  container.textContent = "";
  
  words.forEach((word, index) => {
    const span = document.createElement("span");
    span.textContent = word + "\u00A0";
    span.style.animationDelay = `${index * 0.15}s`;
    container.appendChild(span);
  });
  
  
  const target = document.querySelector('.animateOnce')
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        target.classList.add('txtAnimate')
      }
    });
  }, { threshold: 0 });
  observer.observe(target);
  
})