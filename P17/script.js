// AI Response samples
const aiResponses = {
    greeting: [
        "Hello! How can I assist you today?",
        "Hey there! What can I help you with?",
        "Hi! I'm here to help. What do you need?",
    ],
    help: [
        "I'd be happy to help! Could you tell me more about what you need?",
        "Of course! I'm here to assist. What's your question?",
        "Sure thing! What can I help you with?",
    ],
    how: [
        "That's a great question! Let me explain...",
        "I can definitely help with that! Here's what you need to know...",
        "Good question! It works like this...",
    ],
    name: [
        "I'm ChatAI, your intelligent conversational assistant. Nice to meet you!",
        "I'm ChatAI - powered by advanced natural language processing to help you with whatever you need!",
        "I'm ChatAI, your AI companion. Ready to help!",
    ],
    time: [
        "I'm available 24/7, always ready to chat!",
        "I never sleep! I'm here whenever you need me.",
        "Round the clock support is my thing!",
    ],
    thanks: [
        "You're welcome! Feel free to ask me anything else.",
        "Happy to help! Is there anything else you'd like to know?",
        "My pleasure! Let me know if you need anything else.",
    ],
    default: [
        "That's interesting! Tell me more about that.",
        "I see what you mean. How can I help you with that?",
        "Got it! I'm here to assist with any questions.",
        "That sounds good! What else would you like to know?",
        "Interesting point! Let me know how I can help.",
    ],
};

// Get random response based on keywords
function getAIResponse(userMessage) {
    const message = userMessage.toLowerCase().trim();

    if (message.includes('hi') || message.includes('hello') || message.includes('hey')) {
        return getRandomResponse(aiResponses.greeting);
    } else if (message.includes('help') || message.includes('can you')) {
        return getRandomResponse(aiResponses.help);
    } else if (message.includes('how')) {
        return getRandomResponse(aiResponses.how);
    } else if (message.includes('name') || message.includes('who')) {
        return getRandomResponse(aiResponses.name);
    } else if (message.includes('time') || message.includes('24/7') || message.includes('available')) {
        return getRandomResponse(aiResponses.time);
    } else if (message.includes('thanks') || message.includes('thank') || message.includes('thanks')) {
        return getRandomResponse(aiResponses.thanks);
    } else {
        return getRandomResponse(aiResponses.default);
    }
}

function getRandomResponse(responses) {
    return responses[Math.floor(Math.random() * responses.length)];
}

// Typing animation
async function typeMessage(element, text, speed = 30) {
    return new Promise((resolve) => {
        let index = 0;
        element.textContent = '';

        function type() {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
                setTimeout(type, speed);
            } else {
                resolve();
            }
        }

        type();
    });
}

// Create typing indicator
function createTypingIndicator() {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message ai-message';

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';

    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';

    for (let i = 0; i < 3; i++) {
        const dot = document.createElement('div');
        dot.className = 'typing-dot';
        typingDiv.appendChild(dot);
    }

    contentDiv.appendChild(typingDiv);
    messageDiv.appendChild(contentDiv);

    return messageDiv;
}

// Add message to chat
function addMessage(text, isUser = true) {
    const messagesContainer = document.getElementById('messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'ai-message'}`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = text;

    messageDiv.appendChild(contentDiv);
    messagesContainer.appendChild(messageDiv);

    // Auto-scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    return messageDiv;
}

// Send message handler
async function sendMessage() {
    const input = document.getElementById('message-input');
    const message = input.value.trim();

    if (!message) return;

    // Add user message
    addMessage(message, true);
    input.value = '';

    // Show typing indicator
    const messagesContainer = document.getElementById('messages');
    const typingDiv = createTypingIndicator();
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Simulate delay for AI response (1-2 seconds)
    await new Promise((resolve) => {
        setTimeout(resolve, 1000 + Math.random() * 1000);
    });

    // Remove typing indicator
    typingDiv.remove();

    // Get AI response
    const aiResponse = getAIResponse(message);

    // Create AI message container
    const aiMessageDiv = document.createElement('div');
    aiMessageDiv.className = 'message ai-message';

    const aiContentDiv = document.createElement('div');
    aiContentDiv.className = 'message-content';

    aiMessageDiv.appendChild(aiContentDiv);
    messagesContainer.appendChild(aiMessageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Type the response
    await typeMessage(aiContentDiv, aiResponse, 20);

    // Auto-scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Event listeners
document.addEventListener('DOMContentLoaded', function () {
    const sendBtn = document.getElementById('send-btn');
    const messageInput = document.getElementById('message-input');

    sendBtn.addEventListener('click', sendMessage);

    messageInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Focus on input
    messageInput.focus();
});
