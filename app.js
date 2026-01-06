const quizContainer = document.getElementById("quizContainer");
const questionContainer = document.getElementById("questionContainer");
const optionsContainer = document.getElementById("optionsContainer");
const nextButton = document.getElementById("nextButton");
const scoreContainer = document.getElementById("scoreContainer");
const restartButton = document.getElementById("restartButton");
const scoreResult = document.getElementById("score");

const quizData = [
    {question: "Which array method adds an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: 0},
    {question: "How should you declare i to 0 in a for loop?",
    options: ["i = 0", "const i = 0", "var i = 0", "let i = 0"],
    answer: 3},
    {question: "When does a while loop terminate?",
    options: ["When it loops through an array", "When i equals 0", "When the conditonal becomes false", "When the conditional becomes true"],
    answer: 2},
    {question: "What is the logic operator for and",
    options: ["||", "&&", "!", "=="],
    answer: 1},
    {question: "What does a 'click' event listener do?",
    options: ["Simulates clicks on a target", "Your dishes", "Executes when target element is clicked", "Prevents the user from clicking on an element"],
    answer: 2}
];

const quizLength = quizData.length

let score = 0;

let pos = -1;

function resetPos(){
    pos = -1;
    score = 0;
    scoreResult.textContent = ""
}

function selectOption(index){
    const currentButton = document.getElementById(`optionButton${index}`);
    let answer = quizData[pos].answer;
    if (index == answer){
        currentButton.style.backgroundColor = "green";
        score += 1
    } else{
        currentButton.style.backgroundColor = "red";
    }

    const buttons = document.querySelectorAll('.optionButton');

    buttons.forEach(button => {
        button.disabled = true;
    });
}

function removeAllButtons(){
    optionsContainer.innerHTML = "";
    nextButton.disabled = false;
    nextButton.textContent = "Next Question"
    questionContainer.textContent = ""
}

function generateQuestions(){
    pos += 1;
    removeAllButtons();
    if (pos == quizLength-1){
        nextButton.textContent = "Finish Quiz"
    } else if (pos >= quizLength){
        nextButton.textContent = "Finish Quiz"
        scoreResult.textContent = `Your Score: ${score}`
        nextButton.disabled = true;
        return;
    }
        questionContainer.textContent = quizData[pos].question
        currentQuestion = quizData[pos]
        currentQuestion.options.forEach((option, index) => 
            {const optionButton = document.createElement('button');  
            optionButton.textContent = option;  
            optionButton.addEventListener('click', () => selectOption(index));
            optionButton.id = `optionButton${index}`
            optionButton.classList.add("optionButton");
            optionsContainer.appendChild(optionButton);});
}

nextButton.addEventListener('click', generateQuestions);
restartButton.addEventListener('click', function() {removeAllButtons(), resetPos()});