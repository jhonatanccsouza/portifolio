const botao = document.getElementById('botao-tema');
const body = document.body;
const homeLink = document.getElementById("homeLink")
let atualSection = 0;

function updateHome(){
  if(window.innerWidth >= 768){
    homeLink.setAttribute("href", "#video")
    return;
  }else if(atualSection == 0){
    homeLink.setAttribute('href', "#video")
    return;
  } else if (atualSection == 457){
    homeLink.setAttribute('href', "#ficha")
  }

  homeLink.setAttribute("href", "#ficha")
}

// Persistência do tema
const temasalvo = localStorage.getItem('tema');
temaEscuro(temasalvo === 'escuro');

// Função para alternar entre tema claro e escuro
function temaEscuro(tipo) {
  if (tipo == true) {
    body.classList.add('escuro');
    botao.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    body.classList.remove('escuro');
    botao.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
}

botao.addEventListener('click', () => {
  const isescuro = body.classList.toggle('escuro');
  temaEscuro(isescuro);
  localStorage.setItem('tema', isescuro ? 'escuro' : 'claro');
});

// Scroll suave para links de navegação
const navLinks = document.querySelectorAll('#menu ul a.link');
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const headerHeight = document.querySelector('header').offsetHeight;
      const targetPosition = target.offsetTop - headerHeight - 20;
      atualSection = targetPosition
      updateHome()
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

let modalCertificado = document.getElementById("modal-certificado")

function mostrarCertificado(path){
  let certificado = `<img src="${path}" alt="CERTIFICADO">`
  let sectionCertificado = document.querySelector('#modal-certificado section.certificado')

  modalCertificado.style.display = "flex";
  modalCertificado.style.backgroundColor = "rgba(0, 0, 0, 0.658)";
  sectionCertificado.innerHTML = certificado
}

modalCertificado.addEventListener("click", () => {
  modalCertificado.style.display = "none";
})
