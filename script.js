
/* ==========================================
   1. QUIZ QUESTIONS
========================================== */

const questions = [

    {
        question: "When is Lunar's Birthday?",
        options: [
            "Dec 16th",
            "Today",
            "Now",
            "When when"
        ],
        correctAnswer: 0,
        explanation: "You can't possibly not know this one ♡"
    },

    {
        question: "Who am I?",
        options: [
            "Dhila",
            "Sayang",
            "Princess",
            "Nyai Ndoro"
        ],
        correctAnswer: 1,
        explanation: "If you get it wrong, it means you don't love me anymore 😤"
    },

    {
        question: "What date did you first confess your feelings to me?",
        options: [
            "April 2nd",
            "April 11th",
            "April 7th",
            "April 9th"
        ],
        correctAnswer: 3,
        explanation: "Hope you can guess it hahaha"
    },

    {
        question: "When was the first time we walked home together in the rain?",
        options: [
            "April 20th",
            "May 1st",
            "May 12th",
            "April 21st"
        ],
        correctAnswer: 3,
        explanation: "Hope you still remember ♡"
    },

    {
        question: "What day and date did we start wearing our couple bracelets?",
        options: [
            "Thursday, May 21st",
            "Wednesday, May 27th",
            "Thursday, June 4th",
            "Wednesday, June 3rd"
        ],
        correctAnswer: 2,
        explanation: "Do you still remember it, just friend? ♡"
    }

];


/* ==========================================
   2. MYSTERY BOX CONTENTS

   EDIT YOUR GIFTS HERE!
========================================== */


const gifts = [

    // MYSTERY BOX 1
    {
        title: "A Letter For You ♡",
        description: `Happy 20th birthday, Tias! ❤️

I hope life treats you a little softer this year. I hope you find more reasons to smile, more moments to be happy, and more things that make you feel alive.

You’ve done so well making it this far. 20 years of living, growing, learning, and getting through things that not everyone knows about. I know it hasn’t always been easy. I know some days have been heavier than others, and there were probably moments when you felt like giving up. But look at you, you’re still here. And I hope you realize how amazing that is.

I know life hasn't been treating you the best, but hey, look how far you've made it. You've got more strength in you than you know. You’ve made it through every difficult day so far, and I hope you never forget how much that means.

As you enter this new chapter, I hope you never feel like you have to figure everything out all at once. Take your time, make mistakes, chase your dreams, and enjoy the little things along the way. You deserve a life that feels as beautiful as the heart you have.

And please, don't be too hard on yourself, okay? I'm so proud of the person you are and the person you're becoming. I hope I get to see you grow through many more birthdays, celebrate your little wins, hold your hand through the hard days, and love you in every version of yourself.

If there's one thing I wish for you, it's that you get to experience a life that makes you glad you stayed.

Thank you for holding on. Thank you for staying alive a little longer. Thank you for making it to 20. I'm so glad you're here, and I'm even happier that I get to be part of your life.

Happy birthday, Tias. With lovely ❤️`
    },

    // MYSTERY BOX 2 - SPOTIFY PLAYLIST
    {
        title: "Our Little Soundtrack ♡",
        description: "A collection of songs that remind me of you"
    },

    // MYSTERY BOX 3
    {
        title: "Look How Far You've Come ♡",
        description: "Your third gift will be here..."
    }

];



/* ==========================================
   3. GET HTML ELEMENTS
========================================== */

// Music
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicToggle");

// Pages
const welcomeSection = document.getElementById("welcomeSection");
const quizSection = document.getElementById("quizSection");
const resultSection = document.getElementById("resultSection");
const giftSection = document.getElementById("giftSection");

// Welcome
const startButton = document.getElementById("startButton");

// Quiz
const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const answerFeedback = document.getElementById("answerFeedback");

const checkAnswerButton = document.getElementById("checkAnswerButton");
const nextQuestionButton = document.getElementById("nextQuestionButton");

// Result   
const finalScore = document.getElementById("finalScore");
const playAgainButton = document.getElementById("playAgainButton");
const nextPageButton = document.getElementById("nextPageButton");

// Gifts
const giftBoxes = document.querySelectorAll(".gift-box");
const giftReveal = document.getElementById("giftReveal");
const giftTitle = document.getElementById("giftTitle");
const giftDescription = document.getElementById("giftDescription");
// Spotify Playlist
const spotifyPlaylist = document.getElementById("spotifyPlaylist");


/* ==========================================
   4. QUIZ VARIABLES
========================================== */

let currentQuestion = 0;
let selectedAnswer = null;
let score = 0;
let answered = false;


/* ==========================================
   5. PAGE NAVIGATION
========================================== */

function showPage(page) {

    welcomeSection.hidden = true;
    quizSection.hidden = true;
    resultSection.hidden = true;
    giftSection.hidden = true;

    page.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* ==========================================
   6. BACKGROUND MUSIC
========================================== */

musicButton.addEventListener("click", async function () {

    if (music.paused) {

        try {

            await music.play();

            musicButton.innerHTML = "♫ Pause Music";

        } catch (error) {

            console.error("Music error:", error);

            alert("Music could not be played. Please check your MP3 file.");

        }

    } else {

        music.pause();

        musicButton.innerHTML = "♫ Play Music";

    }

});


/* ==========================================
   7. START BUTTON
========================================== */

startButton.addEventListener("click", function () {

    showPage(quizSection);

    startQuiz();

});


/* ==========================================
   8. START / RESET QUIZ
========================================== */

function startQuiz() {

    currentQuestion = 0;
    score = 0;

    showQuestion();

}


/* ==========================================
   9. DISPLAY QUESTION
========================================== */

function showQuestion() {

    selectedAnswer = null;
    answered = false;

    const question = questions[currentQuestion];

    questionNumber.textContent =
        `QUESTION ${currentQuestion + 1} OF ${questions.length}`;

    questionText.textContent = question.question;

    answerOptions.innerHTML = "";

    answerFeedback.hidden = true;

    checkAnswerButton.hidden = false;
    checkAnswerButton.disabled = true;

    nextQuestionButton.hidden = true;


    // Create answer buttons

    question.options.forEach(function (option, index) {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "answer-option";

        button.textContent = option;


        button.addEventListener("click", function () {

            if (answered) {
                return;
            }

            selectedAnswer = index;

            // Remove previous selection

            document.querySelectorAll("#answerOptions button")
                .forEach(function (item) {

                    item.classList.remove("selected");

                });

            // Highlight selected answer

            button.classList.add("selected");

            checkAnswerButton.disabled = false;

        });


        answerOptions.appendChild(button);

    });

}


/* ==========================================
   10. CHECK ANSWER
========================================== */

checkAnswerButton.addEventListener("click", function () {

    if (selectedAnswer === null || answered) {
        return;
    }

    answered = true;

    const question = questions[currentQuestion];

    const isCorrect = selectedAnswer === question.correctAnswer;


    // Check score

    if (isCorrect) {

        score++;

        answerFeedback.className = "answer-feedback correct";

        answerFeedback.innerHTML =
            "✓ Correct Answer! ♡<br>" + question.explanation;

    } else {

        answerFeedback.className = "answer-feedback wrong";

        answerFeedback.innerHTML =
            "✗ Oops! That's not quite right.<br>" +
            "The correct answer is: <strong>" +
            question.options[question.correctAnswer] +
            "</strong><br>" +
            question.explanation;

    }


    answerFeedback.hidden = false;


    // Disable all answer buttons

    document.querySelectorAll("#answerOptions button")
        .forEach(function (button) {

            button.disabled = true;

        });


    checkAnswerButton.hidden = true;

    nextQuestionButton.hidden = false;


    // Change button text on final question

    if (currentQuestion === questions.length - 1) {

        nextQuestionButton.textContent = "See My Result ♡";

    } else {

        nextQuestionButton.textContent = "Next Question →";

    }

});


/* ==========================================
   11. NEXT QUESTION / QUIZ RESULT
========================================== */

nextQuestionButton.addEventListener("click", function () {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

});


/* ==========================================
   12. SHOW QUIZ RESULT
========================================== */

function showResult() {

    showPage(resultSection);

    finalScore.textContent =
        `You got ${score} out of ${questions.length} questions correct! ♡`;

}


/* ==========================================
   13. PLAY AGAIN BUTTON
========================================== */

playAgainButton.addEventListener("click", function () {

    showPage(quizSection);

    startQuiz();

});


/* ==========================================
   14. NEXT BUTTON - GO TO GIFTS
========================================== */

nextPageButton.addEventListener("click", function () {

    showPage(giftSection);

});



/* ==========================================
   15. MYSTERY BOX INTERACTION
========================================== */

giftBoxes.forEach(function (box) {

    box.addEventListener("click", function () {

        const giftIndex = Number(box.dataset.gift);

        const selectedGift = gifts[giftIndex];

        // Tampilkan judul dan deskripsi hadiah
        giftTitle.textContent = selectedGift.title;

        giftDescription.textContent = selectedGift.description;

        // Tampilkan area hadiah
        giftReveal.hidden = false;

        // Tampilkan Spotify hanya pada Mystery Box 2
        if (spotifyPlaylist) {
            spotifyPlaylist.hidden = giftIndex !== 1;
        }

        // Highlight kotak yang dipilih
        giftBoxes.forEach(function (item) {
            item.classList.remove("opened");
        });

        box.classList.add("opened");

        // Scroll ke area hadiah
        setTimeout(function () {

            giftReveal.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }, 150);

    });


/* =====================================
   MYSTERY BOX 03 - OPEN SCRAPBOOK
===================================== */

const scrapbookSection = document.getElementById("scrapbookSection");
const giftSection = document.getElementById("giftSection");
const backToGiftsButton = document.getElementById("backToGiftsButton");

// Klik Mystery Box nomor 03
document.addEventListener("click", function(event) {

    const box = event.target.closest('.gift-box[data-gift="2"]');

    if (!box) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    // Sembunyikan halaman Mystery Box
    giftSection.hidden = true;

    // Sembunyikan area hadiah lama jika masih terbuka
    const giftReveal = document.getElementById("giftReveal");

    if (giftReveal) {
        giftReveal.hidden = true;
    }

    // Tampilkan scrapbook
    scrapbookSection.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}, true);


// Tombol kembali ke Mystery Box
backToGiftsButton.addEventListener("click", function() {

    scrapbookSection.hidden = true;
    giftSection.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// =========================
// LAST PAGE INTERACTIONS
// =========================

const revealSecretButton = document.getElementById("revealSecretButton");
const apologyButton = document.getElementById("apologyButton");
const birthdayButton = document.getElementById("birthdayButton");

const lastIntro = document.getElementById("lastIntro");
const lastReveal = document.getElementById("lastReveal");
const lastApology = document.getElementById("lastApology");
const lastBirthday = document.getElementById("lastBirthday");

function showLastPageContent(contentToShow) {
  [lastIntro, lastReveal, lastApology, lastBirthday].forEach((content) => {
    content.hidden = true;
  });

  contentToShow.hidden = false;
}

revealSecretButton.addEventListener("click", () => {
  showLastPageContent(lastReveal);
});

apologyButton.addEventListener("click", () => {
  showLastPageContent(lastApology);
});

birthdayButton.addEventListener("click", () => {
  showLastPageContent(lastBirthday);
});



// =========================
// SCRAPBOOK TO LAST PAGE
// =========================

const continueButton = document.getElementById("continueToLastPageButton");

if (continueButton) {
    continueButton.addEventListener("click", function () {
        document.getElementById("scrapbookSection").hidden = true;
        document.getElementById("lastPageSection").hidden = false;

        window.scrollTo(0, 0);
    });
}


});
