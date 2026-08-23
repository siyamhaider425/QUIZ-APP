/**
 * ProQuiz Master - Main JavaScript Application
 * Features: Categories, Difficulties, Timers, Lifelines, Sound Effects, LocalStorage, Review Mode
 */

// --- Question Bank ---
const quizData = {
    general: [
        { q: "What is the capital of France?", options: ["London", "Berlin", "Paris", "Madrid"], answer: "Paris" },
        { q: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], answer: "Mars" },
        { q: "Who painted the Mona Lisa?", options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"], answer: "Leonardo da Vinci" },
        { q: "What is the largest ocean on Earth?", options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"], answer: "Pacific Ocean" },
        { q: "Which country is known as the Land of the Rising Sun?", options: ["China", "Japan", "South Korea", "Thailand"], answer: "Japan" },
        { q: "What is the chemical symbol for gold?", options: ["Ag", "Au", "Pb", "Fe"], answer: "Au" },
        { q: "How many continents are there on Earth?", options: ["5", "6", "7", "8"], answer: "7" },
        { q: "Which animal is known as the 'Ship of the Desert'?", options: ["Horse", "Elephant", "Camel", "Donkey"], answer: "Camel" },
        { q: "What is the tallest mountain in the world?", options: ["K2", "Mount Kilimanjaro", "Mount Everest", "Matterhorn"], answer: "Mount Everest" },
        { q: "In which year did the Titanic sink?", options: ["1912", "1905", "1920", "1898"], answer: "1912" }
    ],
    science: [
        { q: "What gas do plants absorb from the atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], answer: "Carbon Dioxide" },
        { q: "What is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Endoplasmic Reticulum"], answer: "Mitochondria" },
        { q: "What is the atomic number of Carbon?", options: ["6", "8", "12", "14"], answer: "6" },
        { q: "At what temperature are Celsius and Fahrenheit equal?", options: ["0", "-40", "32", "100"], answer: "-40" },
        { q: "Which blood cells fight infections?", options: ["Red blood cells", "White blood cells", "Platelets", "Plasma"], answer: "White blood cells" },
        { q: "What force keeps us on the ground?", options: ["Magnetism", "Friction", "Gravity", "Tension"], answer: "Gravity" },
        { q: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Platinum"], answer: "Diamond" },
        { q: "What planet is closest to the Sun?", options: ["Mercury", "Venus", "Earth", "Mars"], answer: "Mercury" },
        { q: "What is the speed of light approx?", options: ["300,000 km/s", "150,000 km/s", "1,000 km/s", "3,000,000 km/s"], answer: "300,000 km/s" },
        { q: "What element does 'O' represent on the periodic table?", options: ["Osmium", "Oxygen", "Oganesson", "Oxalate"], answer: "Oxygen" }
    ],
    computer: [
        { q: "What does CPU stand for?", options: ["Central Process Unit", "Central Processing Unit", "Computer Personal Unit", "Central Processor Utility"], answer: "Central Processing Unit" },
        { q: "Which of the following is a programming language?", options: ["HTML", "CSS", "Python", "SQL"], answer: "Python" },
        { q: "What does RAM stand for?", options: ["Read Access Memory", "Random Access Memory", "Run Active Module", "Rapid Access Mainframe"], answer: "Random Access Memory" },
        { q: "Who is known as the father of computers?", options: ["Alan Turing", "Charles Babbage", "Bill Gates", "Steve Jobs"], answer: "Charles Babbage" },
        { q: "What does HTTP stand for?", options: ["HyperText Transfer Protocol", "HyperText Transmission Program", "Hyperlink Transfer Technology Protocol", "High Transfer Text Protocol"], answer: "HyperText Transfer Protocol" },
        { q: "Which component is considered primary volatile memory?", options: ["Hard Drive", "SSD", "RAM", "Flash Drive"], answer: "RAM" },
        { q: "What does IP stand for in networking?", options: ["Internal Program", "Internet Protocol", "Information Provider", "Interconnected Port"], answer: "Internet Protocol" },
        { q: "What is the main function of an operating system?", options: ["Manage hardware and software", "Design websites", "Compile code", "Protect against viruses only"], answer: "Manage hardware and software" },
        { q: "Which company developed the Windows operating system?", options: ["Apple", "Google", "IBM", "Microsoft"], answer: "Microsoft" },
        { q: "What is open-source software?", options: ["Software locked by copyright", "Software whose source code is freely available", "Software that costs money", "Software that only runs offline"], answer: "Software whose source code is freely available" }
    ],
    javascript: [
        { q: "Inside which HTML element do we put the JavaScript?", options: ["<script>", "<js>", "<javascript>", "<code>"], answer: "<script>" },
        { q: "How do you write 'Hello World' in an alert box?", options: ["msg('Hello World');", "alertBox('Hello World');", "alert('Hello World');", "msgBox('Hello World');"], answer: "alert('Hello World');" },
        { q: "How do you create a function in JavaScript?", options: ["function:myFunction()", "function myFunction()", "create myFunction()", "def myFunction()"], answer: "function myFunction()" },
        { q: "How to write an IF statement in JavaScript?", options: ["if i = 5 then", "if (i == 5)", "if i == 5 then", "if i = 5"], answer: "if (i == 5)" },
        { q: "Which operator is used to assign a value to a variable?", options: ["*", "-", "=", "x"], answer: "=" },
        { q: "What is the output of typeof null in JavaScript?", options: ["'null'", "'object'", "'undefined'", "'number'"], answer: "'object'" },
        { q: "Which method removes the last element from an array?", options: ["pop()", "push()", "shift()", "unshift()"], answer: "pop()" },
        { q: "How do you declare a constant variable in JavaScript?", options: ["var", "let", "const", "constant"], answer: "const" },
        { q: "Which built-in method combines two arrays?", options: ["append()", "concat()", "join()", "combine()"], answer: "concat()" },
        { q: "What is NaN stand for?", options: ["Not a Number", "New assigned Node", "Null and Null", "Name and Number"], answer: "Not a Number" }
    ],
    history: [
        { q: "Who was the first President of the United States?", options: ["Thomas Jefferson", "Abraham Lincoln", "George Washington", "John Adams"], answer: "George Washington" },
        { q: "In which year did World War II end?", options: ["1943", "1945", "1950", "1939"], answer: "1945" },
        { q: "What ancient civilization built the pyramids of Giza?", options: ["Romans", "Greeks", "Egyptians", "Mayans"], answer: "Egyptians" },
        { q: "Who discovered America in 1492?", options: ["Vasco da Gama", "Christopher Columbus", "Ferdinand Magellan", "Amerigo Vespucci"], answer: "Christopher Columbus" },
        { q: "What wall divided Berlin from 1961 to 1989?", options: ["The Iron Wall", "The Berlin Wall", "The German Wall", "The East Wall"], answer: "The Berlin Wall" },
        { q: "Who was the famous queen of ancient Egypt who died in 30 BC?", options: ["Nefertiti", "Cleopatra", "Hatshepsut", "Ankhesenamun"], answer: "Cleopatra" },
        { q: "Which empire built the Colosseum in Rome?", options: ["Ottoman Empire", "Roman Empire", "British Empire", "Mongol Empire"], answer: "Roman Empire" },
        { q: "The Renaissance period originated in which country?", options: ["France", "Italy", "England", "Spain"], answer: "Italy" },
        { q: "Who wrote the 'I Have a Dream' speech?", options: ["Malcolm X", "Nelson Mandela", "Martin Luther King Jr.", "Barack Obama"], answer: "Martin Luther King Jr." },
        { q: "Which event triggered World War I?", options: ["The invasion of Poland", "The assassination of Archduke Franz Ferdinand", "The sinking of the Lusitania", "The bombing of Pearl Harbor"], answer: "The assassination of Archduke Franz Ferdinand" }
    ],
    geography: [
        { q: "Which desert is the largest hot desert in the world?", options: ["Gobi Desert", "Kalahari Desert", "Sahara Desert", "Atacama Desert"], answer: "Sahara Desert" },
        { q: "What is the longest river in the world?", options: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"], answer: "Nile River" },
        { q: "Which country has the most natural lakes?", options: ["Canada", "Russia", "USA", "Brazil"], answer: "Canada" },
        { q: "Mount Fuji is located in which country?", options: ["China", "Japan", "Indonesia", "Philippines"], answer: "Japan" },
        { q: "What is the smallest independent country in the world?", options: ["Monaco", "Liechtenstein", "Vatican City", "San Marino"], answer: "Vatican City" },
        { q: "Which US state has the longest coastline?", options: ["California", "Florida", "Alaska", "Texas"], answer: "Alaska" },
        { q: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Brisbane"], answer: "Canberra" },
        { q: "Through which of these countries does the Amazon River NOT flow?", options: ["Brazil", "Peru", "Colombia", "Argentina"], answer: "Argentina" },
        { q: "What is the highest waterfall in the world?", options: ["Niagara Falls", "Angel Falls", "Victoria Falls", "Iguazu Falls"], answer: "Angel Falls" },
        { q: "Which mountain range separates Europe from Asia?", options: ["The Alps", "The Andes", "The Himalayas", "The Ural Mountains"], answer: "The Ural Mountains" }
    ],
    sports: [
        { q: "How many players are on a standard soccer team on the field?", options: ["9", "10", "11", "12"], answer: "11" },
        { q: "In which sport is the term 'Love' used for zero score?", options: ["Badminton", "Tennis", "Cricket", "Basketball"], answer: "Tennis" },
        { q: "How many rings are on the Olympic flag?", options: ["4", "5", "6", "7"], answer: "5" },
        { q: "Which country won the FIFA World Cup in 2018?", options: ["Germany", "Brazil", "France", "Argentina"], answer: "France" },
        { q: "What is the national sport of Canada?", options: ["Ice Hockey", "Lacrosse", "Baseball", "Curling"], answer: "Lacrosse" },
        { q: "How long is a marathon race?", options: ["21.1 km", "42.2 km", "50 km", "10 km"], answer: "42.2 km" },
        { q: "In basketball, how many points is a shot made from behind the arc worth?", options: ["1", "2", "3", "4"], answer: "3" },
        { q: "Which boxer was known as 'The Greatest' and 'The Louisville Lip'?", options: ["Mike Tyson", "Muhammad Ali", "Floyd Mayweather", "Joe Frazier"], answer: "Muhammad Ali" },
        { q: "How many holes are played in a standard round of golf?", options: ["9", "12", "18", "20"], answer: "18" },
        { q: "Which sport uses a shuttlecock?", options: ["Tennis", "Badminton", "Table Tennis", "Squash"], answer: "Badminton" }
    ]
};

const categoryMeta = [
    { id: "general", name: "General Knowledge", icon: "fa-globe" },
    { id: "science", name: "Science", icon: "fa-flask" },
    { id: "computer", name: "Computer Science", icon: "fa-laptop-code" },
    { id: "javascript", name: "JavaScript", icon: "fa-code" },
    { id: "history", name: "History", icon: "fa-landmark" },
    { id: "geography", name: "Geography", icon: "fa-mountain" },
    { id: "sports", name: "Sports", icon: "fa-futbol" }
];

// --- App State ---
let selectedCategory = "general";
let selectedDifficulty = "easy";
let currentQuestions = [];
let currentIndex = 0;
let userAnswers = [];
let score = 0;
let timer = null;
let timeLeft = 15;
let fiftyFiftyUsed = false;
let skipUsed = false;
let highScore = localStorage.getItem("proQuizHighScore") || 0;

// --- DOM Elements ---
const setupScreen = document.getElementById("setupScreen");
const quizScreen = document.getElementById("quizScreen");
const resultsScreen = document.getElementById("resultsScreen");

const categoryGrid = document.getElementById("categoryGrid");
const startBtn = document.getElementById("startBtn");
const themeToggle = document.getElementById("themeToggle");
const headerHighScore = document.getElementById("headerHighScore");

const questionCounter = document.getElementById("questionCounter");
const progressBar = document.getElementById("progressBar");
const timerBadge = document.getElementById("timerBadge");
const timeLeftSpan = document.getElementById("timeLeft");
const questionText = document.getElementById("questionText");
const optionsList = document.getElementById("optionsList");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const fiftyFiftyBtn = document.getElementById("fiftyFiftyBtn");
const skipBtn = document.getElementById("skipBtn");

const resTotal = document.getElementById("resTotal");
const resCorrect = document.getElementById("resCorrect");
const resWrong = document.getElementById("resWrong");
const resPercentage = document.getElementById("resPercentage");
const performanceMessage = document.getElementById("performanceMessage");
const restartBtn = document.getElementById("restartBtn");
const reviewBtn = document.getElementById("reviewBtn");
const reviewContainer = document.getElementById("reviewContainer");
const reviewList = document.getElementById("reviewList");

const confirmModal = document.getElementById("confirmModal");
const modalCancel = document.getElementById("modalCancel");
const modalConfirm = document.getElementById("modalConfirm");

const soundCorrect = document.getElementById("soundCorrect");
const soundWrong = document.getElementById("soundWrong");
const soundClick = document.getElementById("soundClick");

// --- Initialization ---
function init() {
    headerHighScore.textContent = highScore;
    renderCategories();
    setupEventListeners();
}

function playSound(sound) {
    try {
        sound.currentTime = 0;
        sound.play().catch(() => { });
    } catch (e) { }
}

function renderCategories() {
    categoryGrid.innerHTML = "";
    categoryMeta.forEach(cat => {
        const card = document.createElement("div");
        card.className = `category-card ${cat.id === selectedCategory ? 'selected' : ''}`;
        card.dataset.id = cat.id;
        card.innerHTML = `
            <i class="fa-solid ${cat.icon}"></i>
            <span>${cat.name}</span>
        `;
        card.addEventListener("click", () => {
            playSound(soundClick);
            document.querySelectorAll(".category-card").forEach(c => c.classList.remove("selected"));
            card.classList.add("selected");
            selectedCategory = cat.id;
        });
        categoryGrid.appendChild(card);
    });
}

function setupEventListeners() {
    // Theme Toggle
    themeToggle.addEventListener("click", () => {
        const html = document.documentElement;
        const currentTheme = html.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        html.setAttribute("data-theme", newTheme);
        themeToggle.innerHTML = newTheme === "dark" ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
    });

    // Difficulty Selectors
    document.querySelectorAll(".diff-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            playSound(soundClick);
            document.querySelectorAll(".diff-btn").forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            selectedDifficulty = e.target.dataset.diff;
        });
    });

    // Start Quiz
    startBtn.addEventListener("click", () => {
        playSound(soundClick);
        startQuiz();
    });

    // Navigation
    nextBtn.addEventListener("click", () => {
        playSound(soundClick);
        currentIndex++;
        if (currentIndex < currentQuestions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    });

    prevBtn.addEventListener("click", () => {
        playSound(soundClick);
        if (currentIndex > 0) {
            currentIndex--;
            loadQuestion();
        }
    });

    // Lifelines
    fiftyFiftyBtn.addEventListener("click", () => {
        if (!fiftyFiftyUsed) {
            playSound(soundClick);
            applyFiftyFifty();
        }
    });

    skipBtn.addEventListener("click", () => {
        if (!skipUsed) {
            playSound(soundClick);
            applySkip();
        }
    });

    // Restart & Review
    restartBtn.addEventListener("click", () => {
        playSound(soundClick);
        confirmModal.classList.remove("hidden");
    });

    modalCancel.addEventListener("click", () => {
        playSound(soundClick);
        confirmModal.classList.add("hidden");
    });

    modalConfirm.addEventListener("click", () => {
        playSound(soundClick);
        confirmModal.classList.add("hidden");
        resetToSetup();
    });

    reviewBtn.addEventListener("click", () => {
        playSound(soundClick);
        reviewContainer.classList.toggle("hidden");
        reviewBtn.innerHTML = reviewContainer.classList.contains("hidden")
            ? '<i class="fa-solid fa-list-check"></i> Review Answers'
            : '<i class="fa-solid fa-eye-slash"></i> Hide Review';
    });

    // Keyboard Support
    document.addEventListener("keydown", (e) => {
        if (quizScreen.classList.contains("active")) {
            const key = parseInt(e.key);
            if (key >= 1 && key <= 4) {
                const options = optionsList.querySelectorAll(".option-btn");
                if (options[key - 1] && !options[key - 1].classList.contains("disabled")) {
                    options[key - 1].click();
                }
            }
        }
    });
}

// --- Quiz Engine ---
function startQuiz() {
    const rawQuestions = quizData[selectedCategory] || quizData.general;

    // Set time per difficulty
    if (selectedDifficulty === "easy") timeLeft = 20;
    else if (selectedDifficulty === "medium") timeLeft = 15;
    else timeLeft = 10;

    // Shuffle and pick 10 questions max
    currentQuestions = JSON.parse(JSON.stringify(rawQuestions))
        .sort(() => Math.random() - 0.5)
        .slice(0, 10);

    // Randomize options for each question
    currentQuestions.forEach(q => {
        q.shuffledOptions = [...q.options].sort(() => Math.random() - 0.5);
    });

    currentIndex = 0;
    userAnswers = new Array(currentQuestions.length).fill(null);
    score = 0;
    fiftyFiftyUsed = false;
    skipUsed = false;

    fiftyFiftyBtn.disabled = false;
    skipBtn.disabled = false;

    setupScreen.classList.remove("active");
    quizScreen.classList.add("active");

    loadQuestion();
}

function loadQuestion() {
    clearInterval(timer);

    const q = currentQuestions[currentIndex];
    questionCounter.textContent = `Question ${currentIndex + 1} of ${currentQuestions.length}`;
    progressBar.style.width = `${((currentIndex + 1) / currentQuestions.length) * 100}%`;

    questionText.textContent = q.q;
    optionsList.innerHTML = "";

    // Render Options
    q.shuffledOptions.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerHTML = `<span>${idx + 1}. ${opt}</span>`;

        // If already answered in this session
        if (userAnswers[currentIndex] !== undefined && userAnswers[currentIndex] !== null) {
            btn.classList.add("disabled");
            if (opt === q.answer) {
                btn.classList.add("correct");
            } else if (opt === userAnswers[currentIndex]) {
                btn.classList.add("incorrect");
            }
        } else {
            btn.addEventListener("click", () => selectAnswer(opt, btn));
        }

        optionsList.appendChild(btn);
    });

    // Navigation button states
    prevBtn.disabled = currentIndex === 0;
    if (userAnswers[currentIndex] !== undefined && userAnswers[currentIndex] !== null) {
        nextBtn.disabled = false;
    } else {
        nextBtn.disabled = true;
    }

    startTimer();
}

function startTimer() {
    let currentTimerVal = timeLeft;
    timeLeftSpan.textContent = currentTimerVal;

    timer = setInterval(() => {
        currentTimerVal--;
        timeLeftSpan.textContent = currentTimerVal;

        if (currentTimerVal <= 0) {
            clearInterval(timer);
            handleTimeOut();
        }
    }, 1000);
}

function handleTimeOut() {
    if (userAnswers[currentIndex] === undefined || userAnswers[currentIndex] === null) {
        userAnswers[currentIndex] = "TIMEOUT";
        playSound(soundWrong);

        // Reveal correct option
        const q = currentQuestions[currentIndex];
        const options = optionsList.querySelectorAll(".option-btn");
        options.forEach(opt => {
            opt.classList.add("disabled");
            if (opt.textContent.includes(q.answer)) {
                opt.classList.add("correct");
            }
        });

        nextBtn.disabled = false;
    }
}

function selectAnswer(selectedOption, selectedBtn) {
    clearInterval(timer);
    const q = currentQuestions[currentIndex];
    userAnswers[currentIndex] = selectedOption;

    const options = optionsList.querySelectorAll(".option-btn");
    options.forEach(opt => opt.classList.add("disabled"));

    if (selectedOption === q.answer) {
        selectedBtn.classList.add("correct");
        score++;
        playSound(soundCorrect);
    } else {
        selectedBtn.classList.add("incorrect");
        playSound(soundWrong);
        options.forEach(opt => {
            if (opt.textContent.includes(q.answer)) {
                opt.classList.add("correct");
            }
        });
    }

    nextBtn.disabled = false;
}

// --- Lifelines Implementation ---
function applyFiftyFifty() {
    fiftyFiftyUsed = true;
    fiftyFiftyBtn.disabled = true;
    const q = currentQuestions[currentIndex];
    const options = optionsList.querySelectorAll(".option-btn");

    let removedCount = 0;
    options.forEach(opt => {
        if (!opt.textContent.includes(q.answer) && removedCount < 2) {
            opt.style.opacity = "0.2";
            opt.classList.add("disabled");
            removedCount++;
        }
    });
}

function applySkip() {
    skipUsed = true;
    skipBtn.disabled = true;
    clearInterval(timer);
    userAnswers[currentIndex] = "SKIPPED";

    currentIndex++;
    if (currentIndex < currentQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// --- Results & Review ---
function showResults() {
    clearInterval(timer);
    quizScreen.classList.remove("active");
    resultsScreen.classList.add("active");

    const total = currentQuestions.length;
    const correct = score;
    const wrong = total - correct;
    const percentage = Math.round((correct / total) * 100);

    resTotal.textContent = total;
    resCorrect.textContent = correct;
    resWrong.textContent = wrong;
    resPercentage.textContent = `${percentage}%`;

    // Performance Message
    if (percentage === 100) performanceMessage.textContent = "Outstanding! Perfect score!";
    else if (percentage >= 80) performanceMessage.textContent = "Great job! Excellent performance.";
    else if (percentage >= 50) performanceMessage.textContent = "Good effort! Room for improvement.";
    else performanceMessage.textContent = "Keep practicing! You'll get better.";

    // High Score Check
    if (score > highScore) {
        highScore = score;
        localStorage.setItem("proQuizHighScore", highScore);
        headerHighScore.textContent = highScore;
    }

    renderReview();
}

function renderReview() {
    reviewList.innerHTML = "";
    currentQuestions.forEach((q, idx) => {
        const userAns = userAnswers[idx];
        const isCorrect = userAns === q.answer;

        const item = document.createElement("div");
        item.className = `review-item ${isCorrect ? 'correct' : 'incorrect'}`;
        item.innerHTML = `
            <div class="review-q">Q${idx + 1}: ${q.q}</div>
            <div class="review-details">Your Answer: <span>${userAns === null ? 'Not Answered' : userAns}</span></div>
            <div class="review-details">Correct Answer: <span>${q.answer}</span></div>
        `;
        reviewList.appendChild(item);
    });
}

function resetToSetup() {
    resultsScreen.classList.remove("active");
    setupScreen.classList.add("active");
    reviewContainer.classList.add("hidden");
    reviewBtn.innerHTML = '<i class="fa-solid fa-list-check"></i> Review Answers';
}

// Initialize on Load
window.addEventListener("DOMContentLoaded", init);