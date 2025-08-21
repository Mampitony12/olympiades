document.addEventListener('DOMContentLoaded', function() {
    // Éléments DOM
    const startScreen = document.getElementById('start-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultScreen = document.getElementById('result-screen');
    const level2Screen = document.getElementById('level2-screen');
    const startBtn = document.getElementById('start-btn');
    const restartBtn = document.getElementById('restart-btn');
    const quizBack = document.getElementById('quiz-back');
    const resultBack = document.getElementById('result-back');
    const level2Back = document.getElementById('level2-back');
    const startMenuBtn = document.getElementById('start-menu-btn');
    const quizMenuBtn = document.getElementById('quiz-menu-btn');
    const resultMenuBtn = document.getElementById('result-menu-btn');
    const level2MenuBtn = document.getElementById('level2-menu-btn');
    const startMenu = document.getElementById('start-menu');
    const quizMenu = document.getElementById('quiz-menu');
    const resultMenu = document.getElementById('result-menu');
    const level2Menu = document.getElementById('level2-menu');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const progressBarFill = document.getElementById('progress-bar-fill');
    const finalScore = document.getElementById('final-score');
    const resultMessage = document.getElementById('result-message');
    const nextLevel = document.getElementById('next-level');
    const level2BackBtn = document.getElementById('level2-back-btn');
    
    // Variables du quiz
    let currentQuestions = [];
    let currentQuestionIndex = 0;
    let score = 0;
    let selectedOption = null;
    
    // Banque de questions
    const questionBank = [
        {
            question: "Que signifie 'trier les déchets'?",
            options: [
                "Les mélanger",
                "Les séparer selon leur type",
                "Les enterrer"
            ],
            correctIndex: 1
        },
        {
            question: "Pourquoi trier les déchets ?",
            options: [
                "Pour polluer plus",
                "Pour recycler et protéger la nature",
                "Pour décorer la maison"
            ],
            correctIndex: 1
        },
        {
            question: "Quel objet peut-on réutiliser ?",
            options: [
                "Sac en tissu",
                "Carton sale",
                "Papier souillé"
            ],
            correctIndex: 0
        },
        {
            question: "Quelle est la couleur habituelle des poubelles de recyclage plastique ?",
            options: [
                "Jaune",
                "Rouge",
                "Bleu"
            ],
            correctIndex: 0
        },
        {
            question: "Que faire avec du papier encore propre ?",
            options: [
                "Le jeter",
                "Le réutiliser",
                "Le brûler"
            ],
            correctIndex: 1
        },
        {
            question: "Pourquoi les déchets plastiques sont dangereux ?",
            options: [
                "Ils se décomposent très vite",
                "Ils polluent longtemps et blessent les animaux",
                "Ils nourrissent les plantes"
            ],
            correctIndex: 1
        },
        {
            question: "Que faire des vieux vêtements abîmés ?",
            options: [
                "Les jeter n'importe où",
                "Les recycler ou les transformer",
                "Les laisser dehors"
            ],
            correctIndex: 1
        },
        {
            question: "Quel est l'avantage du compostage ?",
            options: [
                "Nourrir le sol naturellement",
                "Créer des déchets en plus",
                "Produire du plastique"
            ],
            correctIndex: 0
        }
    ];
    
    // Gestion du menu hamburger
    function toggleMenu(menuBtn, menu) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('active');
            menu.classList.toggle('active');
        });
    }
    
    toggleMenu(startMenuBtn, startMenu);
    toggleMenu(quizMenuBtn, quizMenu);
    toggleMenu(resultMenuBtn, resultMenu);
    toggleMenu(level2MenuBtn, level2Menu);
    
    // Gestion des actions du menu
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('click', () => {
            const action = item.dataset.action;
            if (action === 'home') {
                showScreen(startScreen);
            } else if (action === 'restart') {
                startQuiz();
            }
            document.querySelectorAll('.menu').forEach(menu => menu.classList.remove('active'));
            document.querySelectorAll('.menu-btn').forEach(btn => btn.classList.remove('active'));
        });
    });
    
    // Événements pour les flèches de retour
    quizBack.addEventListener('click', () => showScreen(startScreen));
    resultBack.addEventListener('click', () => showScreen(quizScreen));
    level2Back.addEventListener('click', () => showScreen(resultScreen));
    
    // Démarrer le quiz
    startBtn.addEventListener('click', startQuiz);
    restartBtn.addEventListener('click', startQuiz);
    nextLevel.addEventListener('click', () => {
        if (score >= 3) {
            console.log("Passage au niveau 2 activé");
            showScreen(level2Screen);
        } else {
            console.log("Score insuffisant pour passer au niveau 2");
        }
    });
    level2BackBtn.addEventListener('click', () => showScreen(resultScreen));
    
    function startQuiz() {
        score = 0;
        currentQuestionIndex = 0;
        selectedOption = null;
        currentQuestions = getRandomQuestions(5);
        showScreen(quizScreen);
        showQuestion();
    }
    
    function getRandomQuestions(n) {
        const shuffled = [...questionBank].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, n);
    }
    
    function showQuestion() {
        selectedOption = null;
        const currentQuestion = currentQuestions[currentQuestionIndex];
        questionText.textContent = currentQuestion.question;
        optionsContainer.innerHTML = '';
        currentQuestion.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.classList.add('option');
            optionElement.textContent = option;
            optionElement.dataset.index = index;
            optionElement.addEventListener('click', selectOption);
            optionsContainer.appendChild(optionElement);
        });
        updateProgressBar();
    }
    
    function updateProgressBar() {
        const progress = (currentQuestionIndex / currentQuestions.length) * 100;
        progressBarFill.style.width = `${progress}%`;
    }
    
    function selectOption(e) {
        if (selectedOption !== null) {
            const previousOption = optionsContainer.querySelector('.selected');
            if (previousOption) {
                previousOption.classList.remove('selected');
            }
        }
        const optionElement = e.target;
        optionElement.classList.add('selected');
        selectedOption = parseInt(optionElement.dataset.index);
        setTimeout(checkAnswer, 600);
    }
    
    function checkAnswer() {
        const currentQuestion = currentQuestions[currentQuestionIndex];
        if (selectedOption === currentQuestion.correctIndex) {
            score++;
        }
        currentQuestionIndex++;
        if (currentQuestionIndex < currentQuestions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }
    
    function showResults() {
        showScreen(resultScreen);
        finalScore.textContent = `${score} / ${currentQuestions.length}`;
        if (score >= 3) {
            resultMessage.textContent = "Félicitations! Vous passez au niveau 2.";
            resultMessage.className = "message success";
            nextLevel.style.display = "block";
            launchConfetti();
        } else {
            resultMessage.textContent = "Vous devez obtenir au moins 3/5 pour passer au niveau suivant. Réessayez!";
            resultMessage.className = "message failure";
            nextLevel.style.display = "none";
        }
    }
    
    function launchConfetti() {
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            const overlayRect = resultScreen.querySelector('.overlay').getBoundingClientRect();
            const startX = overlayRect.left + Math.random() * overlayRect.width;
            const startY = overlayRect.top + Math.random() * overlayRect.height;
            confetti.style.left = `${startX}px`;
            confetti.style.top = `${startY}px`;
            confetti.style.setProperty('--dx', (Math.random() - 0.5) * 2);
            confetti.style.setProperty('--dy', (Math.random() - 0.5) * 2);
            confetti.style.setProperty('--rot', `${Math.random() * 720}deg`);
            confetti.style.animationDelay = `${Math.random() * 0.5}s`;
            const colors = ['#4CAF50', '#388E3C', '#FFC107'];
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 4000);
        }
    }
    
    function showScreen(screen) {
        startScreen.classList.remove('active');
        quizScreen.classList.remove('active');
        resultScreen.classList.remove('active');
        level2Screen.classList.remove('active');
        screen.classList.add('active');
        document.querySelectorAll('.menu').forEach(menu => menu.classList.remove('active'));
        document.querySelectorAll('.menu-btn').forEach(btn => btn.classList.remove('active'));
    }
    
    // Initialiser l'écran de démarrage
    showScreen(startScreen);
});