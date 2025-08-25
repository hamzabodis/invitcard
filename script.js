let logo = document.getElementById("logo");

function goHome(){
    window.location.href="index.html";
}


let currentsilde = 0;
const sildes= document.querySelectorAll('.slide');

function afficherSlides(index){
    sildes.forEach((slide, i)=>{
        slide.classList.remove('active');
        if(i === index){
            slide.classList.add('active');
        }
    })
}

let next = document.getElementById("nxt");
let prv = document.getElementById("prv");

next.addEventListener('click',function(){
    currentsilde = (currentsilde + 1)% sildes.length;
    afficherSlides(currentsilde);
});

function nexto(){
    currentsilde = (currentsilde + sildes.length -1)% sildes.length;
    afficherSlides(currentsilde);
};

setInterval(()=>{
    nexto()
} , 3000);