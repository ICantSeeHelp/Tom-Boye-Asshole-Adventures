const links2 = document.querySelectorAll('#play2')
const btnlove = document.querySelectorAll('#btnLove')
const btndoar = document.querySelectorAll('#btnDoar')

          
let play2 = document.getElementById("play2");
let btnLove = document.getElementById("btnLove");
let btnDoar = document.getElementById("btnDoar");




links2.forEach((play2) => {

    play2.addEventListener("mouseover", playHover2);

})
    


btnlove.forEach((btnLove) => {

    btnLove.addEventListener("mouseover", playHover);
    btnLove.addEventListener("click", playYes);


})

btndoar.forEach((btnDoar) => {

    btnDoar.addEventListener("mouseover", playHover);
    btnDoar.addEventListener("click", playYes);


})


  
function playHover() {
    
        let audio = new Audio("sounds/hover.mp3");
        audio.play()
}

function playYes() {
    
        let audio = new Audio("sounds/yes.mp3");
        audio.play()
}

function playHover2() {
    
    let audio = new Audio("sounds/hover2.mp3");
    audio.play()
}

