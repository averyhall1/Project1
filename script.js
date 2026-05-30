let words = ["Please","Buy","Me","Pink","Roses"]
let index = 0;
let button = document.getElementById("clickButton");
let message = document.getElementById("message");
let flowerGif = document.getElementById("flowerGif");
button.addEventListener ("click", function (){
    index++;
    if (index <words.length){
        button.textContent=words[index];
    } else {
        button.style.display = "none";
        message.textContent = "Please please get me flowers 🌸";
        flowerGif.style.display = "block";
    }
});
