# 🧪 AI-Powered Support Assistant – WeiterEdge Assignment

## 📌 Overview
This project is a full-stack AI-powered support assistant built as part of the WeiterEdge hiring assignment.

Users can chat with an AI assistant via a React UI.  
The assistant responds strictly based on provided product documentation and maintains session-wise context using SQLite.

If a question is outside the documentation, the assistant responds:
> "Sorry, I don’t have information about that."

---

## 🛠 Tech Stack

### Frontend
- React.js
- UUID for session handling

### Backend
- Node.js
- Express.js
- SQLite
- express-rate-limit
- dotenv

---

## 📁 Project Structure

weiteredge-assignment/
│
├── backend/
│ ├── index.js # Express server & API routes
│ ├── db.js # SQLite connection
│ ├── docs.json # Product documentation
│ ├── package.json
│ └── .env.example
│
├── frontend/
│ └── frontend/
│ ├── src/
│ │ ├── App.js
│ │ └── App.css
│ ├── public/
│ └── package.json
│
└── README.md

## 🧠 Features Implemented

- Chat interface built using React
- Session-based conversation handling using UUID
- SQLite database for persistent chat history
- Strict document-based answering (no hallucinations)
- Fallback response for unknown queries
- Rate limiting per IP
- Backend error handling

## 🔌 API Endpoints

### POST /api/chat

**Request**
```json
{
  "sessionId": "abc123",
  "message": "How can I reset my password?"
}

**Response**
{
  "reply": "Users can reset password from Settings > Security.",
  "tokensUsed": 48
}