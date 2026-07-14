/*
    Quiz questions array

    Each object contains:
    question
    available options
    correct answer
*/


const questions = [

    {
        question:
            "What does HTML stand for?",

        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlink Text Language",
            "Home Tool Markup Language"
        ],

        answer:
            "Hyper Text Markup Language"
    },


    {
        question:
            "Which language is used for styling websites?",

        options: [
            "HTML",
            "CSS",
            "Java",
            "Python"
        ],

        answer:
            "CSS"
    },


    {
        question:
            "Which keyword creates a variable in JavaScript?",

        options: [
            "var",
            "define",
            "variable",
            "create"
        ],

        answer:
            "var"
    },


    {
        question:
            "Which method prints output in console?",

        options: [
            "console.log()",
            "print()",
            "display()",
            "write()"
        ],

        answer:
            "console.log()"
    }

];



// Current question number

let currentQuestion = 0;


// User score

let score = 0;


// Getting HTML elements

const questionElement =
    document.getElementById("question");


const optionsElement =
    document.getElementById("options");


const nextButton =
    document.getElementById("next-btn");


const resultElement =
    document.getElementById("result");





/*
    Function to display questions
*/

function loadQuestion() {


    // Clear previous options

    optionsElement.innerHTML = "";


    // Hide result

    resultElement.innerHTML = "";


    // Get current question object

    let current =
        questions[currentQuestion];



    // Display question text

    questionElement.innerText =
        current.question;



    /*
        Create buttons
        dynamically for options
    */

    current.options.forEach(option => {


        let button =
            document.createElement("button");


        button.innerText =
            option;


        button.classList.add(
            "option-btn"
        );


        /*
            Checking selected answer
        */

        button.onclick = function () {


            if (option === current.answer) {

                score++;

                button.style.background =
                    "green";

            }

            else {

                button.style.background =
                    "red";

            }


            // Disable all buttons after answer

            document
                .querySelectorAll(".option-btn")
                .forEach(btn => {

                    btn.disabled = true;

                });


        };


        optionsElement.appendChild(button);


    });


}





/*
    Next button functionality
*/

nextButton.onclick = function () {


    currentQuestion++;



    /*
        Check if quiz finished
    */

    if (currentQuestion < questions.length) {


        loadQuestion();


    }


    else {


        showResult();


    }


};





/*
    Display final score
*/

function showResult() {


    questionElement.innerText =
        "Quiz Completed!";


    optionsElement.innerHTML = "";


    nextButton.style.display = "none";


    resultElement.innerHTML =

        `
    Your Score:
    ${score}/${questions.length}
    
    <br><br>

    <button onclick="restartQuiz()">
    Restart Quiz
    </button>
    `;


}





/*
    Restart quiz function
*/

function restartQuiz() {


    currentQuestion = 0;

    score = 0;


    nextButton.style.display =
        "inline-block";


    loadQuestion();


}





// Start quiz when page loads

loadQuestion();