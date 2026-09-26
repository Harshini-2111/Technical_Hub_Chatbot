# 🤖 Technical Hub Chatbot

A responsive web-based chatbot interface for Technical Hub. The project provides a simple login screen and a conversational UI that sends user messages to an AWS API endpoint.

## ✨ Features

- Responsive login and chatbot interfaces
- Clean, accessible form controls
- Enter-to-send and Shift+Enter for multiline messages
- Auto-resizing message input
- Voice input when supported by the browser
- Loading/error states for API requests
- Responsive layout for desktop, tablet, and mobile
- Organized assets and project documentation

## 🛠️ Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- AWS API Gateway endpoint for chatbot requests

## 📁 Project Structure

```text
Technical_Hub_Chatbot/
├── assets/
│   ├── robot.jpg
│   ├── technical-hub-logo.jpg
│   └── th-bot-logo.jpg
├── docs/
│   └── TH_BOT_Document.pdf
├── chat.html
├── index.html
├── script.js
├── style.css
└── README.md
```

## 🚀 Run Locally

No build step is required.

### Option 1: VS Code Live Server

Open the project in VS Code and use the Live Server extension.

### Option 2: Python local server

```bash
python -m http.server 5500
```

Then open:

```text
http://localhost:5500
```

> Opening the HTML files directly may work for the UI, but a local HTTP server is recommended for testing browser APIs and network requests.

## 🔌 Chatbot API

The frontend currently sends messages to the configured AWS API Gateway endpoint in `script.js`.

The request body is:

```json
{
  "message": "Hello"
}
```

The frontend expects a JSON response containing either a `response` or `message` field.

### Important

The current login is **demo-only client-side validation**. It does not authenticate users securely. For a production application, authentication should be implemented on a backend using a proper identity provider or authentication service.

## 🔮 Suggested Next Steps

- Add real authentication and authorization
- Move the API endpoint into environment-specific configuration
- Add automated tests
- Add a deployment workflow with GitHub Actions
- Add conversation history
- Add a proper backend health check
- Add rate limiting and request validation
- Add a production error-monitoring solution

## 👩‍💻 Author

**Harshini Pechetti**

GitHub: https://github.com/Harshini-2111

## 📄 License

Add a license appropriate for your project before distributing it publicly.
