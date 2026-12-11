
// MYSTICAL MEADOWS
// Main game functionality


// ELEMENTAL COMPANIONS

const companions = {
    fire: {
        name: "Phoenix",
        folder: "phoenix",
        symbol: "🔥",
        description:
            "Passionate, courageous and adventurous. Your Phoenix carries the warmth of an eternal flame."
    },

    water: {
        name: "Water Dragon",
        folder: "waterdragon",
        symbol: "💧",
        description:
            "Calm, intuitive and compassionate. Your Water Dragon brings peace wherever it goes."
    },

    earth: {
        name: "Kirin",
        folder: "kirin",
        symbol: "🌿",
        description:
            "Gentle, loyal and grounded. Your Kirin carries the magic of the enchanted forest."
    },

    air: {
        name: "Cloud Fox",
        folder: "cloudfox",
        symbol: "☁️",
        description:
            "Curious, imaginative and free-spirited. Your Cloud Fox follows wherever the wind leads."
    }
};


// NEW FOOD INVENTORY

const foods = [
    {
        id: "chili",
        name: "Chili Pepper",
        element: "fire"
    },
    {
        id: "fireberries",
        name: "Fire Berries",
        element: "fire"
    },
    {
        id: "seaweed",
        name: "Seaweed",
        element: "water"
    },
    {
        id: "starfish",
        name: "Starfish",
        element: "water"
    },
    {
        id: "acorn",
        name: "Acorn",
        element: "earth"
    },
    {
        id: "mushroom",
        name: "Mushroom",
        element: "earth"
    },
    {
        id: "apple",
        name: "Apple",
        element: "earth"
    },
    {
        id: "leaves",
        name: "Leafy Greens",
        element: "earth"
    },
    {
        id: "cloudcream",
        name: "Cloud Cream",
        element: "air"
    },
    {
        id: "cottoncandy",
        name: "Cotton Candy",
        element: "air"
    }
];


// HABITATS

const habitats = [
    {
        id: "fire",
        name: "Ember Cavern"
    },
    {
        id: "water",
        name: "Crystal Waters"
    },
    {
        id: "earth",
        name: "Enchanted Forest"
    },
    {
        id: "air",
        name: "Cloud Meadows"
    }
];


// PERSONALITY QUIZ

const questions = [
    {
        question: "Where would you feel most at home?",
        answers: [
            ["A warm cave beside a glowing fire", "fire"],
            ["A tranquil beach with gently rolling waves", "water"],
            ["An enchanted forest full of flowers", "earth"],
            ["An open meadow beneath the clouds", "air"]
        ]
    },

    {
        question: "Which word describes you best?",
        answers: [
            ["Passionate", "fire"],
            ["Compassionate", "water"],
            ["Loyal", "earth"],
            ["Imaginative", "air"]
        ]
    },

    {
        question: "What would your perfect day look like?",
        answers: [
            ["Doing something thrilling and spontaneous", "fire"],
            ["Relaxing beside a peaceful river", "water"],
            ["Exploring nature and gardening", "earth"],
            ["Discovering somewhere new", "air"]
        ]
    },

    {
        question: "What matters most to you?",
        answers: [
            ["Courage", "fire"],
            ["Peace", "water"],
            ["Stability", "earth"],
            ["Freedom", "air"]
        ]
    },

    {
        question: "Choose a magical ability.",
        answers: [
            ["Control flames", "fire"],
            ["Control water", "water"],
            ["Make plants grow", "earth"],
            ["Control the wind", "air"]
        ]
    },

    {
        question: "Choose a treasure.",
        answers: [
            ["A glowing ruby", "fire"],
            ["A shimmering pearl", "water"],
            ["An enchanted emerald", "earth"],
            ["A piece of moonstone", "air"]
        ]
    },

    {
        question: "How do you approach a challenge?",
        answers: [
            ["Face it head on", "fire"],
            ["Trust my intuition", "water"],
            ["Think carefully and stay grounded", "earth"],
            ["Find a creative solution", "air"]
        ]
    }
];


// GAME STATE

let currentElement = "earth";
let currentHabitat = "earth";
let petName = "";
let fullness = 50;
let happiness = 50;
let currentQuestion = 0;
let activeTab = "food";

let scores = {
    fire: 0,
    water: 0,
    earth: 0,
    air: 0
};

let answerHistory = [];
let reactionTimer;
let messageTimer;


// HELPER FUNCTIONS

function get(id) {
    return document.getElementById(id);
}

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

function creaturePath(element) {
    return "Images/" +
        companions[element].folder +
        "/full.png";
}

function habitatPath(element) {
    return "Images/backgrounds/" +
        element +
        ".png";
}

function foodPath(id) {
    return "Images/food/" +
        id +
        ".png";
}


// SCREEN MANAGEMENT

function showScreen(screenId) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    get(screenId).classList.add("active");

    window.scrollTo(0, 0);
}


// START QUIZ

function startQuiz() {

    currentQuestion = 0;

    scores = {
        fire: 0,
        water: 0,
        earth: 0,
        air: 0
    };

    answerHistory = [];

    showScreen("quiz-screen");
    displayQuestion();
}


// DISPLAY QUESTION

function displayQuestion() {

    const question = questions[currentQuestion];

    get("quiz-progress").textContent =
        "Question " +
        (currentQuestion + 1) +
        " of " +
        questions.length;

    get("quiz-progress-fill").style.width =
        ((currentQuestion + 1) / questions.length * 100) +
        "%";

    get("quiz-question").textContent =
        question.question;

    const answerContainer = get("quiz-answers");

    answerContainer.innerHTML = "";

    question.answers.forEach(answer => {

        const button = document.createElement("button");

        button.className = "answer-button";
        button.textContent = answer[0];

        button.addEventListener("click", () => {
            chooseAnswer(answer[1]);
        });

        answerContainer.appendChild(button);
    });
}


// RECORD QUIZ ANSWER

function chooseAnswer(element) {

    scores[element]++;
    answerHistory.push(element);

    currentQuestion++;

    if (currentQuestion < questions.length) {
        displayQuestion();
    } else {
        finishQuiz();
    }
}


// CALCULATE QUIZ RESULT

function finishQuiz() {

    const highestScore = Math.max(
        ...Object.values(scores)
    );

    const tiedElements = Object.keys(scores).filter(
        element => scores[element] === highestScore
    );

    currentElement = answerHistory
        .slice()
        .reverse()
        .find(element => tiedElements.includes(element));

    currentHabitat = currentElement;

    const companion = companions[currentElement];

    get("result-element").textContent =
        companion.symbol +
        " " +
        capitalize(currentElement);

    get("result-name").textContent =
        companion.name;

    get("result-description").textContent =
        companion.description;

    get("result-creature").src =
        creaturePath(currentElement);

    get("pet-name").value = "";

    showScreen("result-screen");
}


// ENTER MAIN GAME

function enterGame() {

    petName = get("pet-name").value.trim();

    if (!petName) {
        petName = companions[currentElement].name;
    }

    fullness = 50;
    happiness = 50;

    showScreen("game-screen");

    updateGame();
    createSparkles();
    selectTab("food");

    showMessage(
        "Welcome to Mystical Meadows, " +
        petName +
        "!"
    );
}


// UPDATE MAIN GAME

function updateGame() {

    const companion = companions[currentElement];

    get("pet-display-name").textContent =
        petName +
        " the " +
        companion.name;

    get("pet-element").textContent =
        companion.symbol +
        " " +
        capitalize(currentElement) +
        " Element";

    get("creature-image").src =
        creaturePath(currentElement);

    get("habitat-background").src =
        habitatPath(currentHabitat);

    updateStats();
}


// UPDATE STAT METERS

function updateStats() {

    fullness = Math.max(
        0,
        Math.min(100, fullness)
    );

    happiness = Math.max(
        0,
        Math.min(100, happiness)
    );

    get("fullness-fill").style.width =
        fullness + "%";

    get("happiness-fill").style.width =
        happiness + "%";

    get("fullness-fill").title =
        fullness + "%";

    get("happiness-fill").title =
        happiness + "%";
}


// GAME MESSAGE

function showMessage(message) {

    clearTimeout(messageTimer);

    const messageBox = get("game-message");

    messageBox.textContent = message;
    messageBox.classList.add("visible");

    messageTimer = setTimeout(() => {
        messageBox.classList.remove("visible");
    }, 3000);
}


// CREATURE REACTIONS

function react(type) {

    clearTimeout(reactionTimer);

    const creature = get("creature-image");
    const bubble = get("reaction-bubble");

    creature.classList.remove("happy", "dislike");

    // Restart the animation.

    void creature.offsetWidth;

    if (type === "happy") {

        creature.classList.add("happy");
        bubble.textContent = "💖";

    } else {

        creature.classList.add("dislike");
        bubble.textContent = "😖";
    }

    reactionTimer = setTimeout(() => {

        creature.classList.remove(
            "happy",
            "dislike"
        );

        bubble.textContent = "";

    }, 1800);
}


// FEED COMPANION

function feedPet(foodId) {

    const food = foods.find(
        item => item.id === foodId
    );

    if (!food) {
        return;
    }

    if (food.element === currentElement) {

        fullness += 15;
        happiness += 10;

        react("happy");

        showMessage(
            petName +
            " loves " +
            food.name +
            "!"
        );

    } else {

        fullness += 3;
        happiness -= 5;

        react("dislike");

        showMessage(
            petName +
            " doesn't like " +
            food.name +
            " very much."
        );
    }

    updateStats();
}


// PETTING

function petCompanion() {

    happiness += 5;

    updateStats();
    react("happy");

    showMessage(
        petName +
        " loves your attention!"
    );
}


// CHANGE HABITAT

function changeHabitat(element) {

    currentHabitat = element;

    get("habitat-background").src =
        habitatPath(element);

    const habitat = habitats.find(
        item => item.id === element
    );

    showMessage(
        "Welcome to " +
        habitat.name +
        "!"
    );
}


// CHANGE COMPANION

function changeCompanion(element) {

    if (element === currentElement) {
        showMessage(
            "You're already playing with " +
            petName +
            "!"
        );
        return;
    }

    clearTimeout(reactionTimer);

    get("reaction-bubble").textContent = "";

    get("creature-image").classList.remove(
        "happy",
        "dislike"
    );

    currentElement = element;
    currentHabitat = element;

    petName = companions[element].name;

    fullness = 50;
    happiness = 50;

    updateGame();

    showMessage(
        "Say hello to your " +
        companions[element].name +
        "!"
    );
}


// CREATE INVENTORY CARD

function createCard(name, imagePath, className) {

    const card = document.createElement("button");

    card.className =
        "item-card " +
        (className || "");

    const image = document.createElement("img");

    image.src = imagePath;
    image.alt = name;
    image.draggable = false;

    const label = document.createElement("span");

    label.textContent = name;

    card.appendChild(image);
    card.appendChild(label);

    return card;
}


// SELECT MENU TAB

function selectTab(tab) {

    activeTab = tab;

    document.querySelectorAll(".tab-button").forEach(button => {

        button.classList.toggle(
            "selected",
            button.dataset.tab === tab
        );
    });

    displayInventory();
}


// DISPLAY INVENTORY

function displayInventory() {

    const inventory = get("inventory-items");
    const instructions = get("inventory-instructions");

    inventory.innerHTML = "";


    // FOOD MENU

    if (activeTab === "food") {

        instructions.textContent =
            "Click a food or drag it to your companion.";

        foods.forEach(food => {

            const card = createCard(
                food.name,
                foodPath(food.id),
                "food-card"
            );

            card.draggable = true;

            card.addEventListener("click", () => {
                feedPet(food.id);
            });

            card.addEventListener("dragstart", event => {

                event.dataTransfer.setData(
                    "text/plain",
                    food.id
                );

                event.dataTransfer.effectAllowed =
                    "copy";
            });

            inventory.appendChild(card);
        });
    }


    // HABITAT MENU

    if (activeTab === "habitats") {

        instructions.textContent =
            "Choose a magical place to explore.";

        habitats.forEach(habitat => {

            const card = createCard(
                habitat.name,
                habitatPath(habitat.id),
                "habitat-card"
            );

            card.addEventListener("click", () => {
                changeHabitat(habitat.id);
            });

            inventory.appendChild(card);
        });
    }


    // COMPANION MENU

    if (activeTab === "companions") {

        instructions.textContent =
            "Choose another mystical companion.";

        Object.keys(companions).forEach(element => {

            const companion = companions[element];

            const card = createCard(
                companion.name,
                creaturePath(element),
                "companion-card"
            );

            card.addEventListener("click", () => {
                changeCompanion(element);
            });

            inventory.appendChild(card);
        });
    }


    // PETTING MENU

    if (activeTab === "pet") {

        instructions.textContent =
            "Give your companion some love!";

        const card = document.createElement("button");

        card.className = "item-card";

        const heart = document.createElement("div");

        heart.className = "pet-action";
        heart.textContent = "💖";

        const label = document.createElement("span");

        label.textContent = "Pet Companion";

        card.appendChild(heart);
        card.appendChild(label);

        card.addEventListener("click", petCompanion);

        inventory.appendChild(card);
    }
}


// DRAG AND DROP FEEDING

get("pet-container").addEventListener(
    "dragover",
    event => {

        event.preventDefault();

        event.dataTransfer.dropEffect = "copy";
    }
);

get("pet-container").addEventListener(
    "drop",
    event => {

        event.preventDefault();

        const foodId = event.dataTransfer.getData(
            "text/plain"
        );

        feedPet(foodId);
    }
);


// CREATE HABITAT SPARKLES

function createSparkles() {

    const layer = get("sparkle-layer");

    layer.innerHTML = "";

    for (let i = 0; i < 22; i++) {

        const sparkle = document.createElement("div");

        sparkle.className = "sparkle";

        sparkle.style.left =
            Math.random() * 100 + "%";

        sparkle.style.top =
            Math.random() * 100 + "%";

        sparkle.style.animationDelay =
            Math.random() * 4 + "s";

        sparkle.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        layer.appendChild(sparkle);
    }
}


// RENAME PET

function renamePet() {

    const newName = prompt(
        "What would you like to name your companion?",
        petName
    );

    if (newName && newName.trim()) {

        petName = newName.trim().slice(0, 20);

        updateGame();

        showMessage(
            "Your companion is now named " +
            petName +
            "!"
        );
    }
}


// RESTART GAME

function restartGame() {

    const confirmed = confirm(
        "Would you like to restart Mystical Meadows?"
    );

    if (confirmed) {

        clearTimeout(reactionTimer);
        clearTimeout(messageTimer);

        get("reaction-bubble").textContent = "";

        get("game-message").classList.remove("visible");

        fullness = 50;
        happiness = 50;
        petName = "";

        startQuiz();
    }
}


// BUTTON EVENTS

get("start-button").addEventListener(
    "click",
    startQuiz
);

get("quiz-back").addEventListener(
    "click",
    () => showScreen("title-screen")
);

get("enter-game").addEventListener(
    "click",
    enterGame
);

get("creature-image").addEventListener(
    "click",
    petCompanion
);

get("rename-button").addEventListener(
    "click",
    renamePet
);

get("title-button").addEventListener(
    "click",
    () => showScreen("title-screen")
);

get("restart-button").addEventListener(
    "click",
    restartGame
);

document.querySelectorAll(".tab-button").forEach(button => {

    button.addEventListener("click", () => {
        selectTab(button.dataset.tab);
    });
});


// STATS GRADUALLY DECREASE

setInterval(() => {

    if (get("game-screen").classList.contains("active")) {

        fullness -= 1;
        happiness -= 1;

        updateStats();
    }

}, 60000);


// INITIAL SCREEN

showScreen("title-screen");
