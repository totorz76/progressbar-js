console.log('oui');

let container = document.getElementById('container');
let box = document.getElementById('box')
let mc = new Hammer(container);
let width = 0;
// box.style.transition = "1.5s"
mc.get('pan').set({direction: Hammer.DIRECTION_ALL});

mc.on("panleft panright", function(event){
    if (event.type === "panright"){
        // ++width;
        width += .5;
    } else if (event.type === "panleft"){
        // --width;
        width -= .5;
    }
    if (width >= 100){
        box.style.width = '100%';
        width = 100;
    } else if (width <= 0){
        box.style.width ='0%';
        width = 0;
    }
    box.style.width = width + '%';
    console.log(width);
})