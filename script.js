
const nameInput = document.getElementById("name");
const startButton = document.getElementById("startButton");
const warning = document.getElementById("warning");
const chat = document.getElementById("chat");
const greeting = document.getElementById("greeting");
const choiceInput = document.getElementById("choice");
const goButton = document.getElementById("goButton");
const response = document.getElementById("response");

// Ask for the user's name
startButton.addEventListener("click", function () {
    const name = nameInput.value;

    if (name.trim() === "") {
        warning.textContent =
            "Name cannot be empty.⛔ Please enter your name.";
        return;
    }

    warning.textContent = "";
    greeting.textContent = `Hello, ${name}!`;
    chat.hidden = false;
});

// Handle the chatbot's three options
goButton.addEventListener("click", function () {
    const answer = choiceInput.value;
    response.replaceChildren();

    if (answer === "greet") {
        addMessage(`Hello, ${nameInput.value}! I am your simple chatbot.🤗`);
        addMessage("I am still a beginner,🐣 so don't mind the simplicity of this chatbot. ( ⸝⸝´꒳`⸝⸝)");
        addMessage("Bye Bye! („• ֊ •„)੭");

    } else if (answer === "test") {
        addMessage("This is a simple test.🧠📚🧮 Note: Write the answer with a full stop at the end.");
        addMessage("What is 234535 * 45?");

        const mathInput = document.createElement("input");
        mathInput.type = "text";
        mathInput.placeholder = "Enter your answer";
        response.appendChild(mathInput);

        const checkButton = document.createElement("button");
        checkButton.textContent = "Check answer";
        response.appendChild(checkButton);

        checkButton.addEventListener("click", function () {
            const previousResult = document.getElementById("mathResult");

            if (previousResult) {
                previousResult.remove();
            }

            if (mathInput.value === "10554075.") {
                addMessage("Correct!🎉", "mathResult");
                addMessage("I don't want to talk about math stuff anymore. Bye Bye!(¬_¬')");
            } else {
                addMessage("Incorrect! The correct answer is 10554075.😝 Bye Bye!", "mathResult");
            }
        });

    } else if (answer === "exit") {
        addMessage("Goodbye!👋😊");

    } else {
        addMessage("Invalid option.😤 BYE!");
    }
});

// Display a message on the webpage
function addMessage(text, id = "") {
    const message = document.createElement("p");
    message.textContent = text;

    if (id) {
        message.id = id;
    }

    response.appendChild(message);
}
