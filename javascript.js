// const { act } = require("react");

var playing = false; //game mode
var score;
var action; //used for countdown
var timeremaining;
var correctAnswer;
var level = 1; // initial level
var attemptsLeft; // number of attempts left


//if we click on start game button/reset button
document.getElementById("startGame").onclick = function() {
    if (playing == true) {
        location.reload(); //reload page
    } else { //if we are not playing
        playing = true; //change mode to playing
        score = 0; //set score to zero
        document.getElementById("scorevalue").innerHTML = score; //show score
        show("timeremaining") //display time counter
        timeremaining = 60;
        document.getElementById("timeremainingvalue").innerHTML = timeremaining; //show time remaining 
        hide("gameOver"); //hide game over box
        document.getElementById("startGame").innerHTML = "Reset Game"; //change button to reset game
        startCountdown(); //start countdown
        generateQA(); //generate a new Q&A
    }
}

for (let i = 1; i < 5; i++) {
    document.getElementById("box" + i).onclick = function () {
        if (!playing) return;

        let selected = parseInt(this.innerHTML);

        if (selected === correctAnswer) { 
            score += 2;
            document.getElementById("scorevalue").innerHTML = score;

            if (score >= 40 && level == 1) { levelUp(); }
            else if (score >= 80 && level == 2) { levelUp(); }
            else if (score >= 120 && level == 3) { levelUp(); }
            else if (score >= 160 && level == 4) { levelUp(); }
            else if (score >= 200 && level == 5) { levelUp(); }

            hide("wrongAnswer");
            show("correctAnswer");
            setTimeout(() => hide("correctAnswer"), 1000);

            generateQA(); // new question
        } 
        else { 
            attemptsLeft--; // ↓↓↓ NEW LOGIC ↓↓↓

            if (attemptsLeft === 0) {
                endGame();
                return;
            }
            
            hide("correctAnswer");
            show("wrongAnswer");

            document.getElementById("wrongAnswer").innerHTML =
                "Wrong! Attempts left: " + attemptsLeft;

            setTimeout(() => hide("wrongAnswer"), 1000);
        }
    };
}


// show correct answer when instruction box is clicked
document.getElementById("instruction").onclick = function() {
    if (playing == true) { //check if we are playing
        document.getElementById("instruction").innerHTML = "Correct Answer: " + correctAnswer;
        setTimeout(function() {
            document.getElementById("instruction").innerHTML = "Click here for the correct answer";
            endGame();
        }, 2000);
    }   
}
// start countdown
function startCountdown() {
    action = setInterval(function() {
        timeremaining -= 1;
        document.getElementById("timeremainingvalue").innerHTML = timeremaining;
            if (timeremaining == 0) { //game over
                stopCountdown();
                show("gameOver");
                endGame();
        // document.getElementById("gameOver").innerHTML = "<p>Game Over!</p><p>Your score is " + score + ".</p>";
        //         hide("timeremaining");
        //         hide("correctAnswer");
        //         hide("wrongAnswer");
        //         playing = false;
        // document.getElementById("startGame").innerHTML = "Start Game";
                
        }
        
    }, 1000);
  
 }

//stop countdown
 function stopCountdown() {
    clearInterval(action);
 }


        //hide an element
 function hide(Id) {
    document.getElementById(Id).style.display = "none";
 }
//show an element
 function show(Id) {
    document.getElementById(Id).style.display = "block";
 } 
 
 // generate question and answers
 function generateQA() {
    attemptsLeft = 2; // reset attempts for each new question
    var x, y;

    if (level == 1) {
        x = 1 + Math.round(9 * Math.random());
        y = 1 + Math.round(9 * Math.random());
    } else if (level == 2) {
        x = 2 + Math.round(18 * Math.random());  
        y = 2 + Math.round(18 * Math.random());  
    } else if (level == 3) {
        x = 3 + Math.round(27 * Math.random());  
        y = 3 + Math.round(27 * Math.random());  
    } else if (level == 4) {
        x = 4 + Math.round(36 * Math.random());  
        y = 4 + Math.round(36 * Math.random());  
    } else if (level == 5) {
        x = 5 + Math.round(45 * Math.random());  
        y = 5 + Math.round(45 * Math.random());  
    }
    correctAnswer = x * y;
    document.getElementById("question").innerHTML = x + "x" + y;

    var correctPosition = 1 + Math.round(3 * Math.random());
    document.getElementById("box" + correctPosition).innerHTML = correctAnswer; //fill one box with the correct answer

    //fill other boxes with wrong answers
    var answers = [correctAnswer];

    for (i = 1; i < 5; i++) {
        if (i != correctPosition) {
            var wrongAnswer;
            do {
                if (level == 1) {
                    wrongAnswer = (1 + Math.round(9 * Math.random())) * (1 + Math.round(9 * Math.random()));
            } else if (level == 2) {
                    wrongAnswer = (2 + Math.round(18 * Math.random())) * (2 + Math.round(18 * Math.random()));
            } else if (level == 3) {
                    wrongAnswer = (3 + Math.round(27 * Math.random())) * (3 + Math.round(27 * Math.random()));
            } else if (level == 4) {
                    wrongAnswer = (4 + Math.round(36 * Math.random())) * (4 + Math.round(36 * Math.random()));
            }else if (level == 5) {
                    wrongAnswer = (5 + Math.round(45 * Math.random())) * (5 + Math.round(45 * Math.random()));
            }
//wrong answer
            // } 
            } while (answers.indexOf(wrongAnswer) > -1) //make sure the wrong answer is not in the array already
            document.getElementById("box" + i).innerHTML = wrongAnswer;
            answers.push(wrongAnswer);
        }
    }
}

function endGame() {
    show("gameOver");
    document.getElementById("gameOver").innerHTML =
        "<p>Game Over!</p><p>Your score is " + score + ".</p>";

    hide("timeremaining");
    hide("correctAnswer");
    hide("wrongAnswer");

    playing = false;
    document.getElementById("startGame").innerHTML = "Start Game";
}

function levelUp() {
    stopCountdown();      // stop the timer
    playing = false;      // pause game mode
    
    // Show the level up box
    show("levelUpBox");

    document.getElementById("currentLevelDisplay").innerHTML = level;
    document.getElementById("nextLevelDisplay").innerHTML = level + 1;

    // Hide other surfaces
    hide("correctAnswer");
    hide("wrongAnswer");
    hide("question");
    hide("choices");

    if (level === 5 && score >= 200) {
    finalWinner();
}

}

document.getElementById("startNextLevelBtn").onclick = function () {
    level++; // move to next level
    
    // Update level display
    document.getElementById("levelvalue").innerHTML = level;

    // Set new time frame
    timeremaining += 60;
    document.getElementById("timeremainingvalue").innerHTML = timeremaining;

    // Hide level up box
    hide("levelUpBox");

    // Show question + choices again
    show("question");
    show("choices");
    show("timeremaining");

    playing = true;

    // Start new level countdown
    startCountdown();

    // Generate new level question
    generateQA();
};

function finalWinner() {
    stopCountdown();
    playing = false;

    document.body.innerHTML += `
        <div id="winnerCelebration" 
             style="position:fixed;top:0;left:0;width:100%;
             height:100%;background:rgba(0,0,0,0.7);color:white;
             font-size:40px;display:flex;flex-direction:column;
             justify-content:center;align-items:center;z-index:9999;">
             
            🎉🎉🎉 <h1>CONGRATULATIONS!!!</h1> 🎉🎉🎉
            <h2>You Have Completed All 5 Levels!</h2>
            <h2>You Are The WINNER!</h2>
            <div style="font-size: 80px;">🎈🎈🎈🎈🎈🎈🎈</div>

            <button onclick="location.reload()" 
                style="padding:20px;font-size:24px;margin-top:30px;">
                Play Again
            </button>
        </div>
    `;
}



// ---------------------------
//if we are playing
//reload page
//else
//change mode to playing
//set score to zero
//show trials left
//hide game over box
//change button text to reset game
//start countdown