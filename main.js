
var homeBtn = document.getElementById("homePage");
var servicesBtn = document.getElementById("servicesPage");
var aboutBtn = document.getElementById("aboutPage");

var why = document.getElementById("whyPage")





homeBtn.addEventListener("click" , function(){
scrollToSection(document.getElementById("heroScroll"));
});



servicesBtn.addEventListener("click" , function(){
scrollToSection(document.getElementById("servicesScroll"));
});



aboutBtn.addEventListener("click" , function(){
scrollToSection(document.getElementById("aboutUsScroll"));
});



why.addEventListener("click" , function(){
scrollToSection(document.getElementById("chooseScroll"));
console.log("Hello")
});










var scroll = document.getElementsByClassName("scroll");























scroll[0].addEventListener("click" , function(){
console.log("Hello")
scrollToSection(document.getElementById("heroScroll"));

});


scroll[1].addEventListener("click" , function(){
  
  
  console.log("Hello")
  
  scrollToSection(document.getElementById("servicesScroll"));
  
});


scroll[2].addEventListener("click" , function(){

console.log("Hello")

scrollToSection(document.getElementById("aboutUsScroll"));

});
















function scrollToSection(target){
target.scrollIntoView({
        behavior: 'smooth', 
        
        block: 'start'
    });
}






// ------------------------------------------------------------------------

// Scroll Animation
const srElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.2
});

srElements.forEach(el => observer.observe(el));

