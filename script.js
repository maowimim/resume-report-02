const darkToggle = document.getElementById("darkToggle");

darkToggle.addEventListener("click", () => {

  document.body.classList.toggle("dark-mode");

});



const downloadBtn = document.querySelector(".download-btn");

downloadBtn.addEventListener("click", () => {

  window.print();

});



const sections = document.querySelectorAll("section");

window.addEventListener("scroll", revealSections);

function revealSections(){

  sections.forEach(section => {

    const sectionTop = section.getBoundingClientRect().top;

    const triggerBottom = window.innerHeight * 0.85;

    if(sectionTop < triggerBottom){

      section.style.opacity = "1";

      section.style.transform = "translateY(0px)";

    }

  });

}



sections.forEach(section => {

  section.style.opacity = "0";

  section.style.transform = "translateY(40px)";

  section.style.transition = "all 0.8s ease";

});

revealSections();