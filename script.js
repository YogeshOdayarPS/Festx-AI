const celebrities = [
    {
        name: "APJ Abdul Kalam",
        clues: [
            "I was loved by students as a mentor and teacher.",
            "I became the 11th President of India in 2002.",
            "I worked with ISRO and DRDO.",
            "I played a key role in India's nuclear tests at Pokhran.",
            "I am known as the Missile Man of India."
        ]
    },
    {
        name: "MS Dhoni",
        clues: [
            "I am from Ranchi, India.",
            "I wear jersey number 7.",
            "I am famous for my finishing skills in cricket.",
            "I captained India to 2011 ICC Cricket World Cup victory.",
            "I retired from international cricket in 2020."
        ]
    },
    {
        name: "Usain Bolt",
        clues: [
            "I am from Jamaica.",
            "My nickname is Lightning Bolt.",
            "I have won 8 Olympic gold medals.",
            "I hold the 100m world record at 9.58 seconds.",
            "I am called the Fastest Man Alive."
        ]
    },
    {
        name: "Elon Musk",
        clues: [
            "I was born in South Africa in 1971.",
            "I co-founded PayPal and started Neuralink.",
            "I founded SpaceX and co-founded Tesla.",
            "I dream of colonizing Mars.",
            "I became the world's richest person multiple times."
        ]
    },
    {
        name: "Leonardo da Vinci",
        clues: [
            "I lived during the Italian Renaissance.",
            "I was also an inventor, engineer, and scientist.",
            "I kept many ideas in notebooks, including flying machines.",
            "I painted The Last Supper.",
            "I painted the Mona Lisa."
        ]
    },
    {
        name: "Surya",
        clues: [
            "I started my career as a child actor.",
            "I am also known for my dance and action sequences.",
            "I won multiple Filmfare Awards.",
            "I starred in movies like Singam and Ghajini.",
            "I am a popular actor in Tamil cinema."
        ]
    },
    {
        name: "Virat Kohli",
        clues: [
            "I am married to Bollywood actress Anushka Sharma.",
            "I am known for my aggressive on-field behavior.",
            "I hold many batting records in ODIs and T20s.",
            "I captained India in all formats of cricket.",
            "I am known as the run machine of India."
        ]
    },
    {
        name: "Neeraj Chopra",
        clues: [
            "I am from Haryana, India.",
            "I am known for my calm demeanor during competitions.",
            "I broke multiple national records in javelin.",
            "I am an Indian javelin thrower.",
            "I won India's first Olympic gold in athletics (Tokyo 2020)."
        ]
    },
    {
        name: "Lionel Messi",
        clues: [
            "I currently play for Inter Miami.",
            "I am famous for my dribbling and free-kick skills.",
            "I spent most of my career at FC Barcelona.",
            "I have won 7 Ballon d'Or awards.",
            "I am an Argentine footballer known worldwide."
        ]
    },
    {
        name: "Will Smith",
        clues: [
            "I started my career as a rapper.",
            "I am known for my charisma and comedy in movies.",
            "I starred in The Fresh Prince of Bel-Air.",
            "I played the lead in Men in Black and I Am Legend.",
            "I have been nominated for multiple Academy Awards."
        ]
    },
    {
        name: "Christopher Nolan",
        clues: [
            "I frequently collaborate with Hans Zimmer for music.",
            "I often use practical effects instead of CGI.",
            "I am known for non-linear storytelling.",
            "I directed Inception, Interstellar, and The Dark Knight Trilogy.",
            "I am a British-American film director."
        ]
    }
];

let gameState = {
    teamName: '',
    shuffledCelebrities: [],
    currentCelebrityIndex: 0,
    currentClueIndex: 0,
    timerInterval: null,
    timeRemaining: 20
};

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function initGame() {
    gameState.shuffledCelebrities = shuffleArray(celebrities).map(celeb => ({
        name: celeb.name,
        clues: shuffleArray(celeb.clues)
    }));
    gameState.currentCelebrityIndex = 0;
    gameState.currentClueIndex = 0;
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

setTimeout(() => {
    const playBtn = document.getElementById('play-btn');
    playBtn.classList.remove('hidden');
}, 3500);

document.getElementById('play-btn').addEventListener('click', function() {
    showScreen('name-screen');
});

function startGame() {
    const teamNameInput = document.getElementById('team-name');
    const teamName = teamNameInput.value.trim();
    
    if (!teamName) {
        alert('⚓ Ahoy! Every crew needs a name, mate!');
        return;
    }
    
    gameState.teamName = teamName;
    const teamDisplay = document.getElementById('team-display');
    teamDisplay.textContent = '';
    const boatEmoji = document.createTextNode('⛵ ');
    const teamNameNode = document.createTextNode(teamName);
    teamDisplay.appendChild(boatEmoji);
    teamDisplay.appendChild(teamNameNode);
    document.getElementById('total-celebrities').textContent = celebrities.length;
    
    initGame();
    showScreen('game-screen');
    showNextClue();
}

function showNextClue() {
    const currentCeleb = gameState.shuffledCelebrities[gameState.currentCelebrityIndex];
    const clueText = currentCeleb.clues[gameState.currentClueIndex];
    
    document.getElementById('current-celebrity').textContent = gameState.currentCelebrityIndex + 1;
    document.getElementById('current-clue').textContent = gameState.currentClueIndex + 1;
    
    const clueElement = document.getElementById('clue-text');
    clueElement.textContent = clueText;
    clueElement.style.animation = 'none';
    setTimeout(() => {
        clueElement.style.animation = 'clueZoom 20s ease-in-out';
    }, 10);
    
    document.getElementById('answer-section').classList.add('hidden');
    document.getElementById('result-section').classList.add('hidden');
    
    startTimer();
}

function startTimer() {
    gameState.timeRemaining = 20;
    const timerFill = document.getElementById('timer-fill');
    timerFill.style.width = '100%';
    
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
    }
    
    gameState.timerInterval = setInterval(() => {
        gameState.timeRemaining -= 0.1;
        const percentage = (gameState.timeRemaining / 20) * 100;
        timerFill.style.width = percentage + '%';
        
        if (gameState.timeRemaining <= 0) {
            clearInterval(gameState.timerInterval);
            gameState.currentClueIndex++;
            
            if (gameState.currentClueIndex < 5) {
                showNextClue();
            } else {
                showAnswerSection();
            }
        }
    }, 100);
}

function showAnswerSection() {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
    }
    
    document.getElementById('answer-section').classList.remove('hidden');
    document.getElementById('answer-input').value = '';
    document.getElementById('answer-input').focus();
}

function checkAnswer() {
    const answerInput = document.getElementById('answer-input');
    const userAnswer = answerInput.value.trim();
    
    if (!userAnswer) {
        alert('🗝️ Ye need to enter an answer to unlock the treasure!');
        return;
    }
    
    const currentCeleb = gameState.shuffledCelebrities[gameState.currentCelebrityIndex];
    const correctAnswer = currentCeleb.name;
    const isCorrect = userAnswer.toLowerCase() === correctAnswer.toLowerCase();
    
    document.getElementById('answer-section').classList.add('hidden');
    
    const resultSection = document.getElementById('result-section');
    const resultMessage = document.getElementById('result-message');
    
    resultSection.classList.remove('hidden', 'correct', 'wrong');
    
    if (isCorrect) {
        resultSection.classList.add('correct');
        resultMessage.innerHTML = `<strong>🎉 Magnificent! The treasure chest opens! 🎉</strong><br><br>⚓ Ye discovered: <strong>${correctAnswer}</strong> ⚓<br><br>🏴‍☠️ A true pirate's instinct! 🏴‍☠️`;
    } else {
        resultSection.classList.add('wrong');
        resultMessage.innerHTML = `<strong>⚓ The treasure slips through yer fingers! ⚓</strong><br><br>The legendary figure was: <strong>${correctAnswer}</strong><br><br>🗺️ Better luck on the next island, mate! 🗺️`;
    }
}

function nextCelebrity() {
    gameState.currentCelebrityIndex++;
    
    if (gameState.currentCelebrityIndex >= gameState.shuffledCelebrities.length) {
        showEndScreen();
    } else {
        gameState.currentClueIndex = 0;
        showNextClue();
    }
}

function showEndScreen() {
    showScreen('end-screen');
    const finalMessage = document.getElementById('final-message');
    const teamNameEscaped = gameState.teamName.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
    finalMessage.innerHTML = `🏴‍☠️ Ahoy, <strong>${teamNameEscaped}</strong>! 🏴‍☠️<br><br>⛵ Ye've sailed through all the treacherous waters and discovered all eleven legendary treasures! ⛵<br><br>🏆 Ye be a true Captain of Knowledge! 🏆<br><br>🪙 May yer treasure chest overflow with gold! 🪙`;
}

function restartGame() {
    gameState = {
        teamName: '',
        shuffledCelebrities: [],
        currentCelebrityIndex: 0,
        currentClueIndex: 0,
        timerInterval: null,
        timeRemaining: 20
    };
    
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
    }
    
    document.getElementById('team-name').value = '';
    
    const festxLogo = document.getElementById('festx-logo');
    festxLogo.style.animation = 'none';
    setTimeout(() => {
        festxLogo.style.animation = 'logoZoomIn 3s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards';
    }, 10);
    
    const playBtn = document.getElementById('play-btn');
    playBtn.classList.add('hidden');
    playBtn.style.animation = 'none';
    
    setTimeout(() => {
        playBtn.classList.remove('hidden');
        playBtn.style.animation = 'playButtonAppear 1s ease-out forwards, buttonPulse 1.5s ease-in-out 1s infinite';
    }, 3500);
    
    showScreen('intro-screen');
}

document.getElementById('start-btn').addEventListener('click', startGame);
document.getElementById('team-name').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        startGame();
    }
});

document.getElementById('submit-btn').addEventListener('click', checkAnswer);
document.getElementById('answer-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        checkAnswer();
    }
});

document.getElementById('next-btn').addEventListener('click', nextCelebrity);
document.getElementById('restart-btn').addEventListener('click', restartGame);

showScreen('intro-screen');
