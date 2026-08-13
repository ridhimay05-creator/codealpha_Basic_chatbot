function sendMessage() {

    const input = document.getElementById("userInput");
    const message = input.value.trim();

    if (message === "") {
        return;
    }

    addMessage(message, "user");

    input.value = "";

    const reply = getBotReply(message);

    setTimeout(function () {
        addMessage(reply, "bot");
    }, 500);
}


function addMessage(message, sender) {

    const chatBox = document.getElementById("chatBox");

    const messageDiv = document.createElement("div");

    if (sender === "user") {
        messageDiv.className = "user-message";
    } else {
        messageDiv.className = "bot-message";
    }

    messageDiv.textContent = message;

    chatBox.appendChild(messageDiv);

    chatBox.scrollTop = chatBox.scrollHeight;
}


function getBotReply(message) {

    message = message.toLowerCase();

    if (
        message.includes("hello") ||
        message.includes("hi") ||
        message.includes("hey")
    ) {
        return "Hello! 👋 How are you?";
    }

    if (message.includes("name")) {
        return "I am a Basic Chatbot 🤖";
    }

    if (message.includes("how are you")) {
        return "I am fine! 😊 Thanks for asking.";
    }

    if (message.includes("help")) {
        return "Sure! I can answer basic questions.";
    }

    if (message.includes("time")) {
        return "Current time is " + new Date().toLocaleTimeString();
    }

    if (message.includes("date")) {
        return "Today's date is " + new Date().toLocaleDateString();
    }

    if (
        message.includes("bye") ||
        message.includes("goodbye")
    ) {
        return "Goodbye! 👋 Have a nice day!";
    }

    return "Sorry, I don't understand that yet. 🤔";
}


function handleEnter(event) {

    if (event.key === "Enter") {
        sendMessage();
    }
}


function clearChat() {

    const chatBox = document.getElementById("chatBox");

    chatBox.innerHTML = `
        <div class="bot-message">
            Hello! 👋 How can I help you?
        </div>
    `;
}
