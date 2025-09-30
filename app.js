// App state management
let currentQuizQuestion = 0;
let quizScore = 0;
let memoryCards = [];
let memoryFlippedCards = [];
let fishingScore = 0;
let fishingInterval;

// Quiz data
const quizQuestions = [
    {
        question: "Which sea creature has no brain or heart but has survived 500+ million years?",
        options: ["Clownfish", "Moon Jellyfish", "Sea Dragon", "Horseshoe Crab"],
        correct: 1,
        explanation: "Moon jellies are incredibly ancient and simple creatures!"
    },
    {
        question: "What makes clownfish so special in terms of gender?",
        options: ["They're all female", "They can change from male to female", "They have no gender", "They're hermaphrodites"],
        correct: 1,
        explanation: "Clownfish are sequential hermaphrodites - they start as males!"
    },
    {
        question: "What do manta rays primarily feed on?",
        options: ["Small fish", "Plankton", "Seaweed", "Crabs"],
        correct: 1,
        explanation: "Despite their size, manta rays are gentle filter feeders!"
    },
    {
        question: "Where would you most likely find a leafy sea dragon?",
        options: ["Caribbean reefs", "Arctic waters", "Australian kelp forests", "Mediterranean sea"],
        correct: 2,
        explanation: "Leafy sea dragons are endemic to southern Australian waters!"
    }
];

// Memory game pairs
const memoryPairs = ["🐠", "🐙", "🦀", "🐟", "🦈", "🐡", "🦞", "🐢"];

// Schedule for October 3, 2025
const schedule = [
    { time: "12:30", activity: "Lunch at Royals Cafe", icon: "🍽️" },
    { time: "14:30", activity: "Singapore Oceanarium Adventure", icon: "🐠" },
    { time: "18:30", activity: "Birthday Dinner at Peppermint Buffet", icon: "🦐" },
    { time: "20:30", activity: "Heading Home", icon: "🏠" }
];

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    updateCountdown();
    setInterval(updateCountdown, 60000); // Update every minute
});

// Start adventure function
function startAdventure() {
    document.getElementById('welcome-screen').classList.add('hidden');
    document.getElementById('main-app').classList.remove('hidden');
    showSection('timeline-section');
}

// Navigation functions
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Update navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    const navButton = document.querySelector(`[data-section="${sectionId.replace('-section', '')}"]`);
    if (navButton) {
        navButton.classList.add('active');
    }
}

// Countdown timer function
function updateCountdown() {
    const now = new Date();
    const today = new Date('2025-10-03');
    
    // Set current date to October 3, 2025 for demo purposes
    const currentTime = new Date('2025-10-03T' + now.toTimeString().split(' ')[0]);
    
    let nextActivity = null;
    let nextActivityTime = null;
    
    for (let i = 0; i < schedule.length; i++) {
        const activityTime = new Date('2025-10-03T' + schedule[i].time + ':00');
        if (currentTime < activityTime) {
            nextActivity = schedule[i];
            nextActivityTime = activityTime;
            break;
        }
    }
    
    const countdownElement = document.getElementById('countdown-timer');
    
    if (nextActivity && nextActivityTime) {
        const timeDiff = nextActivityTime - currentTime;
        const hours = Math.floor(timeDiff / (1000 * 60 * 60));
        const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
        
        if (hours > 0) {
            countdownElement.innerHTML = `${nextActivity.icon} ${nextActivity.activity}<br>in ${hours}h ${minutes}m`;
        } else if (minutes > 0) {
            countdownElement.innerHTML = `${nextActivity.icon} ${nextActivity.activity}<br>in ${minutes} minutes`;
        } else {
            countdownElement.innerHTML = `${nextActivity.icon} ${nextActivity.activity}<br>Starting now!`;
        }
    } else {
        countdownElement.innerHTML = "🎉 Enjoy your special day!";
    }
}

// Map function
function openMap(address) {
    const mapUrl = `https://maps.google.com/?q=${encodeURIComponent(address)}`;
    window.open(mapUrl, '_blank');
}

// Modal functions
function closeModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
    
    // Reset game states when closing modals
    if (modalId === 'quiz-modal') {
        resetQuiz();
    } else if (modalId === 'memory-modal') {
        resetMemoryGame();
    } else if (modalId === 'fishing-modal') {
        resetFishingGame();
    }
}

// Quiz Game Functions
function startQuiz() {
    document.getElementById('quiz-modal').classList.remove('hidden');
    currentQuizQuestion = 0;
    quizScore = 0;
    displayQuizQuestion();
}

function displayQuizQuestion() {
    const quizContent = document.getElementById('quiz-content');
    
    if (currentQuizQuestion >= quizQuestions.length) {
        // Show final score
        quizContent.innerHTML = `
            <div class="quiz-question">
                <h4>🎉 Quiz Complete!</h4>
                <p>You scored ${quizScore} out of ${quizQuestions.length}!</p>
                <button class="btn btn--primary" onclick="resetQuiz()">Play Again</button>
            </div>
        `;
        return;
    }
    
    const question = quizQuestions[currentQuizQuestion];
    
    quizContent.innerHTML = `
        <div class="quiz-question">
            <h4>Question ${currentQuizQuestion + 1}/${quizQuestions.length}</h4>
            <p>${question.question}</p>
            <div class="quiz-options">
                ${question.options.map((option, index) => 
                    `<button class="quiz-option" onclick="selectQuizAnswer(${index})">${option}</button>`
                ).join('')}
            </div>
            <div class="quiz-score">Score: ${quizScore}/${quizQuestions.length}</div>
        </div>
    `;
}

function selectQuizAnswer(selectedIndex) {
    const question = quizQuestions[currentQuizQuestion];
    const options = document.querySelectorAll('.quiz-option');
    
    // Disable all options
    options.forEach(option => option.style.pointerEvents = 'none');
    
    // Show correct/incorrect
    options[selectedIndex].classList.add(selectedIndex === question.correct ? 'correct' : 'incorrect');
    options[question.correct].classList.add('correct');
    
    if (selectedIndex === question.correct) {
        quizScore++;
    }
    
    // Show explanation and next button
    const quizContent = document.getElementById('quiz-content');
    quizContent.innerHTML += `
        <div style="padding: 20px; text-align: center;">
            <p><strong>${question.explanation}</strong></p>
            <button class="btn btn--primary" onclick="nextQuizQuestion()" style="margin-top: 16px;">
                ${currentQuizQuestion < quizQuestions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </button>
        </div>
    `;
}

function nextQuizQuestion() {
    currentQuizQuestion++;
    displayQuizQuestion();
}

function resetQuiz() {
    currentQuizQuestion = 0;
    quizScore = 0;
    displayQuizQuestion();
}

// Memory Game Functions
function startMemoryGame() {
    document.getElementById('memory-modal').classList.remove('hidden');
    initializeMemoryGame();
}

function initializeMemoryGame() {
    const gameBoard = document.getElementById('memory-game-board');
    
    // Create pairs and shuffle
    const cards = [...memoryPairs, ...memoryPairs];
    shuffleArray(cards);
    
    memoryCards = cards.map((symbol, index) => ({
        id: index,
        symbol: symbol,
        flipped: false,
        matched: false
    }));
    
    memoryFlippedCards = [];
    
    // Create game board
    gameBoard.innerHTML = `
        <div class="memory-grid">
            ${memoryCards.map(card => 
                `<div class="memory-card" data-id="${card.id}" onclick="flipMemoryCard(${card.id})">
                    <span class="card-back">🌊</span>
                    <span class="card-front hidden">${card.symbol}</span>
                </div>`
            ).join('')}
        </div>
    `;
}

function flipMemoryCard(cardId) {
    if (memoryFlippedCards.length >= 2) return;
    
    const card = memoryCards[cardId];
    if (card.flipped || card.matched) return;
    
    card.flipped = true;
    memoryFlippedCards.push(card);
    
    const cardElement = document.querySelector(`[data-id="${cardId}"]`);
    cardElement.classList.add('flipped');
    cardElement.querySelector('.card-back').style.display = 'none';
    cardElement.querySelector('.card-front').classList.remove('hidden');
    
    if (memoryFlippedCards.length === 2) {
        setTimeout(checkMemoryMatch, 1000);
    }
}

function checkMemoryMatch() {
    const [card1, card2] = memoryFlippedCards;
    
    if (card1.symbol === card2.symbol) {
        // Match found
        card1.matched = true;
        card2.matched = true;
        
        document.querySelector(`[data-id="${card1.id}"]`).classList.add('matched');
        document.querySelector(`[data-id="${card2.id}"]`).classList.add('matched');
        
        // Check if game is complete
        if (memoryCards.every(card => card.matched)) {
            setTimeout(() => {
                alert('🎉 Congratulations! You found all the pairs!');
            }, 500);
        }
    } else {
        // No match, flip back
        card1.flipped = false;
        card2.flipped = false;
        
        const card1Element = document.querySelector(`[data-id="${card1.id}"]`);
        const card2Element = document.querySelector(`[data-id="${card2.id}"]`);
        
        card1Element.classList.remove('flipped');
        card2Element.classList.remove('flipped');
        card1Element.querySelector('.card-back').style.display = 'block';
        card2Element.querySelector('.card-back').style.display = 'block';
        card1Element.querySelector('.card-front').classList.add('hidden');
        card2Element.querySelector('.card-front').classList.add('hidden');
    }
    
    memoryFlippedCards = [];
}

function resetMemoryGame() {
    memoryCards = [];
    memoryFlippedCards = [];
    document.getElementById('memory-game-board').innerHTML = '';
}

// Fishing Game Functions
function startFishingGame() {
    document.getElementById('fishing-modal').classList.remove('hidden');
    initializeFishingGame();
}

function initializeFishingGame() {
    fishingScore = 0;
    updateFishingScore();
    
    // Start spawning fish
    fishingInterval = setInterval(spawnFish, 2000);
    
    // Stop game after 30 seconds
    setTimeout(() => {
        clearInterval(fishingInterval);
        setTimeout(() => {
            alert(`🎣 Fishing complete! You caught ${fishingScore} fish!`);
        }, 1000);
    }, 30000);
}

function spawnFish() {
    const fishArea = document.getElementById('fishing-area');
    const fish = document.createElement('div');
    const fishTypes = ['🐠', '🐟', '🦈', '🐡', '🐙', '🦀'];
    const randomFish = fishTypes[Math.floor(Math.random() * fishTypes.length)];
    
    fish.className = 'fish';
    fish.innerHTML = randomFish;
    fish.style.top = Math.random() * 250 + 'px';
    fish.onclick = () => catchFish(fish);
    
    fishArea.appendChild(fish);
    
    // Remove fish after animation
    setTimeout(() => {
        if (fish.parentNode) {
            fish.parentNode.removeChild(fish);
        }
    }, 3000);
}

function catchFish(fishElement) {
    fishingScore++;
    updateFishingScore();
    
    // Animate catch
    fishElement.style.transform = 'scale(1.5)';
    fishElement.style.opacity = '0';
    
    setTimeout(() => {
        if (fishElement.parentNode) {
            fishElement.parentNode.removeChild(fishElement);
        }
    }, 300);
}

function updateFishingScore() {
    document.getElementById('fishing-score').textContent = fishingScore;
}

function resetFishingGame() {
    clearInterval(fishingInterval);
    fishingScore = 0;
    document.getElementById('fishing-area').innerHTML = '';
    document.getElementById('fishing-score').textContent = '0';
}

// Utility functions
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Timeline item click handlers
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.timeline-item').forEach(item => {
        item.addEventListener('click', function() {
            const locationId = this.dataset.location;
            if (locationId) {
                showSection('locations-section');
                // Scroll to specific location card
                setTimeout(() => {
                    const locationCards = document.querySelectorAll('.location-card');
                    if (locationCards[locationId - 1]) {
                        locationCards[locationId - 1].scrollIntoView({ 
                            behavior: 'smooth', 
                            block: 'center' 
                        });
                    }
                }, 100);
            }
        });
    });
});

// Add touch feedback for better mobile experience
document.addEventListener('DOMContentLoaded', function() {
    // Add touch feedback to buttons
    document.querySelectorAll('button, .timeline-item, .nav-item').forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.opacity = '0.7';
        });
        
        element.addEventListener('touchend', function() {
            this.style.opacity = '1';
        });
        
        element.addEventListener('touchcancel', function() {
            this.style.opacity = '1';
        });
    });
});

// Handle modal backdrop clicks
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        const modalId = e.target.id;
        closeModal(modalId);
    }
});