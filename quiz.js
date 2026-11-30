
// JavaScript Quiz Game

// Store quiz questions and answers
const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "new delhi"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    },
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "Which keyword is used to declare a constant in JavaScript?",
        answer: "const"
    },
    {
        question: "Which method converts a string to lowercase?",
        answer: "tolowercase"
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        answer: "//"
    },
    {
        question: "Which data type represents true or false?",
        answer: "boolean"
    }
];

// Function to run the quiz
function runQuiz() {

    // Initialize score
    let score = 0;

    // Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Display question and get user input
        let userAnswer = prompt(
            `Question ${i + 1} of ${quizQuestions.length}\n\n${quizQuestions[i].question}`
        );

        // Handle cancelled prompt
        if (userAnswer === null) {
            alert("Quiz cancelled!");
            return;
        }

        // Normalize user input
        userAnswer = userAnswer.toLowerCase().trim();

        // Check answer
        if (userAnswer === quizQuestions[i].answer) {
            score++;

            alert("Correct answer! Well done.");
        } else {
            alert(
                `Incorrect answer!\n\nCorrect Answer: ${quizQuestions[i].answer}`
            );
        }
    }

    // Display final score
    alert(
        `Quiz Completed!\n\nYour Final Score: ${score}/${quizQuestions.length}\n\n` +
        (score === quizQuestions.length
            ? "Excellent! Perfect score!"
            : score >= quizQuestions.length / 2
                ? "Good job! Keep practicing."
                : "Keep learning and try again!")
    );

}

// Start the quiz
runQuiz();
