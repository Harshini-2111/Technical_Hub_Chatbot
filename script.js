const API_ENDPOINT =
  "https://8l7jesk2la.execute-api.us-east-1.amazonaws.com/thub";

document.addEventListener("DOMContentLoaded", () => {
  setupLogin();
  setupChat();
});

function setupLogin() {
  const form = document.getElementById("login-form");
  if (!form) return;

  const username = document.getElementById("username");
  const password = document.getElementById("password");
  const error = document.getElementById("login-error");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const user = username.value.trim();
    const pass = password.value.trim();

    error.textContent = "";

    if (!user || !pass) {
      error.textContent = "Please enter both your username/email and password.";
      return;
    }

    // This is a demo login. Real authentication should be handled by a backend.
    window.location.href = "chat.html";
  });
}

function setupChat() {
  const form = document.getElementById("chat-form");
  const input = document.getElementById("user-input");
  const voiceButton = document.getElementById("voice-btn");

  if (!form || !input) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    sendMessage();
  });

  input.addEventListener("input", autoResizeInput);

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      form.requestSubmit();
    }
  });

  if (voiceButton) {
    voiceButton.addEventListener("click", startListening);
  }
}

function autoResizeInput() {
  const input = document.getElementById("user-input");
  if (!input) return;

  input.style.height = "auto";
  input.style.height = `${Math.min(input.scrollHeight, 140)}px`;
}

async function sendMessage() {
  const input = document.getElementById("user-input");
  const sendButton = document.getElementById("send-btn");

  if (!input) return;

  const text = input.value.trim();
  if (!text) return;

  addMessage("user", text);
  input.value = "";
  autoResizeInput();

  if (sendButton) {
    sendButton.disabled = true;
    sendButton.textContent = "Sending...";
  }

  const loadingId = addMessage("bot", "Thinking…", true);

  try {
    const response = await fetch(API_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: text })
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    const reply =
      data?.response ||
      data?.message ||
      "Sorry, I didn't understand that.";

    updateMessage(loadingId, reply);
  } catch (error) {
    console.error("TH-Bot API error:", error);
    updateMessage(
      loadingId,
      "I couldn't reach the chatbot service. Please try again."
    );
  } finally {
    if (sendButton) {
      sendButton.disabled = false;
      sendButton.textContent = "Send";
    }

    input.focus();
  }
}

function addMessage(sender, text, temporary = false) {
  const chat = document.getElementById("chat-history");
  if (!chat) return null;

  const message = document.createElement("div");
  const id = `message-${Date.now()}-${Math.random().toString(16).slice(2)}`;

  message.id = id;
  message.className = `message ${sender}${temporary ? " temporary" : ""}`;

  const icon = document.createElement("span");
  icon.className = "message-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = sender === "bot" ? "🤖" : "👤";

  const content = document.createElement("div");
  const name = document.createElement("strong");
  name.textContent = sender === "bot" ? "TH-Bot" : "You";

  const body = document.createElement("p");
  body.textContent = text;

  content.append(name, body);
  message.append(icon, content);
  chat.appendChild(message);

  chat.scrollTop = chat.scrollHeight;
  return id;
}

function updateMessage(id, text) {
  const message = document.getElementById(id);
  if (!message) return;

  const body = message.querySelector("p");
  if (body) body.textContent = text;
  message.classList.remove("temporary");
}

function startListening() {
  const input = document.getElementById("user-input");

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    addMessage(
      "bot",
      "Voice input is not supported by this browser. Please type your message instead."
    );
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    const button = document.getElementById("voice-btn");
    if (button) button.classList.add("listening");
  };

  recognition.onend = () => {
    const button = document.getElementById("voice-btn");
    if (button) button.classList.remove("listening");
  };

  recognition.onerror = (event) => {
    console.error("Speech recognition error:", event.error);
    addMessage("bot", "I couldn't hear that. Please try again or type your message.");
  };

  recognition.onresult = (event) => {
    const transcript = event.results?.[0]?.[0]?.transcript?.trim();
    if (!transcript || !input) return;

    input.value = transcript;
    autoResizeInput();
    sendMessage();
  };

  try {
    recognition.start();
  } catch (error) {
    console.error("Could not start speech recognition:", error);
  }
}
