// Constants for Leitner system
const boxes = [1, 3, 7, 14, 30]; // Intervals in days for Box 1 to Box 5
let words = JSON.parse(localStorage.getItem('words')) || []; // Load words from local storage
let currentReviewIndex = 0; // Track current word in review
let dueWords = []; // Array of words due for review

// Save words to local storage
function saveWords() {
    localStorage.setItem('words', JSON.stringify(words));
}

function addWord(word, definition) {
    words.push({
        word: word,
        definition: definition,
        box: 1, 
        lastReviewed: Date.now() 
    });
    saveWords();
    alert('Word added successfully!');
}

function getDueWords() {
    const now = Date.now();
    return words.filter(word => {
        const daysSinceLastReview = (now - word.lastReviewed) / (1000 * 60 * 60 * 24); // Convert ms to days
        return daysSinceLastReview >= boxes[word.box - 1]; // Check if due based on box interval
    });
}


function showNextWord() {
    if (currentReviewIndex < dueWords.length) {
        const wordObj = dueWords[currentReviewIndex];
        document.getElementById('current-word').textContent = wordObj.word;
        document.getElementById('definition-text').textContent = wordObj.definition; // Set definition text
        document.getElementById('current-definition').style.display = 'none'; // Hide definition initially
        document.getElementById('review-status').textContent = `Word ${currentReviewIndex + 1} of ${dueWords.length}`;
    } else {
    
       
        document.getElementById('review-section').style.display = 'none';
        document.getElementById('start-review').style.display = 'block'; // Show start button again
        alert('Review session complete!');
        dueWords = []; 
    }
}


document.getElementById('word-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const wordInput = document.getElementById('word-input').value.trim();
    const definitionInput = document.getElementById('definition-input').value.trim();
    
    if (wordInput && definitionInput) {
        addWord(wordInput, definitionInput);
        document.getElementById('word-input').value = ''; // Clear input
        document.getElementById('definition-input').value = ''; // Clear input
    }
});


document.getElementById('start-review').addEventListener('click', function() {
    dueWords = getDueWords(); // Get due words
    if (dueWords.length > 0) {
        document.getElementById('review-section').style.display = 'block';
        document.getElementById('start-review').style.display = 'none'; // Hide start button
        currentReviewIndex = 0;
        showNextWord();
    } else {
        alert('No words are due for review!');
    }
});

// Event listener for "I knew it" button
document.getElementById('knew-it').addEventListener('click', function() {
    if (currentReviewIndex < dueWords.length) {
        const wordObj = dueWords[currentReviewIndex];
        if (wordObj.box < boxes.length) { // Move to next box if not at max
            wordObj.box += 1;
        }
        wordObj.lastReviewed = Date.now(); // Update last reviewed timestamp
        saveWords(); // Save changes
        currentReviewIndex++;
        showNextWord(); // Show next word
    }
});

// Event listener for "I didn't know it" button
document.getElementById('didnt-know').addEventListener('click', function() {
    if (currentReviewIndex < dueWords.length) {
        const wordObj = dueWords[currentReviewIndex];
        wordObj.box = 1; // Move back to Box 1
        wordObj.lastReviewed = Date.now(); // Update last reviewed timestamp
        saveWords(); // Save changes
        currentReviewIndex++;
        showNextWord(); // Show next word
    }
});