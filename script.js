document.getElementById("rollbtn").addEventListener("click",function(){
    var randomNumber1 = Math.floor(Math.random() * 6) + 1;// generate random number1
var randomImage1 = "dice" + randomNumber1 + ".png"; // create a dice image filename based on random number
var randomImageSource1 = "images/" + randomImage1; // to find the path of the image 
var image1 = document.querySelectorAll("img")[0];
image1.setAttribute("src", randomImageSource1);//update src attribute of the first dice

var randomNumber2 = Math.floor(Math.random() * 6) + 1;// generate random number2
var randomImage2 = "dice" + randomNumber2 + ".png"; // create a dice image filename based on random number
var randomImageSource2 = "images/" + randomImage2; // to find the path of the image 
var image2 = document.querySelectorAll("img")[1];
image2.setAttribute("src", randomImageSource2);

if (randomNumber1 > randomNumber2) {
    document.querySelector("h1").innerHTML = "Player 1 Wins";
}
else if (randomNumber1 < randomNumber2) {
    document.querySelector("h1").innerHTML = "Player 2 Wins";
}
else {
    document.querySelector("h1").innerHTML = "Draw";
} 

});