function toggleMenu(){
  document.getElementById("menu").classList.toggle("active");
}

/* ANIMASI SCROLL */
const elements = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {
  elements.forEach(el => {
    const position = el.getBoundingClientRect().top;
    if(position < window.innerHeight - 100){
      el.classList.add('show');
    }
  });
});