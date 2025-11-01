var buttonColours = ["red", "blue", "green", "yellow"];
var gamePattern = [];
var userClickedPattern = [];
var started = false;
var level = 0;

function nextSequence() {
    var randomNumber = Math.floor(Math.random()*4);
    var randomChosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);
    //playSound(randomChosenColour);
    level++;
    animatePress(randomChosenColour);
    $("h1").text("level "+level);
}

/*function playSound(name) {
    //$("#" + name).animate({opacity:0.2}, 100).animate({opacity:1}, 100);
    var mysound = new Audio("./sounds/"+name+".mp3");
    mysound.play();
}*/

function animatePress(currentColour) {
    $("#" + currentColour).addClass("pressed");
    setTimeout(() => {
        $("#" + currentColour).removeClass("pressed");
    }, 100);
}

$(".btn").click(function(){
    var userChosenColour = $(this).attr("id");
    userClickedPattern.push(userChosenColour);
    animatePress(userChosenColour);
    //playSound(userChosenColour);
    checkAnswer(level);
})

$(document).keypress(function() {
    if(!started) {
        level = 0;
        started = true;
    }
    setTimeout(() => {
        nextSequence();
    }, 1000);
    
})

function checkAnswer(currentLevel) {
    if (userClickedPattern[userClickedPattern.length - 1] == gamePattern[userClickedPattern.length - 1]) {
        if (userClickedPattern.length == gamePattern.length) {
            userClickedPattern = [];
            setTimeout(() => {
                nextSequence();
            }, 1000);           
            
        }
    } else {
        $("h1").text("Game over. Click any button to start over");
        started = false;
        gamePattern = [];
    }
}