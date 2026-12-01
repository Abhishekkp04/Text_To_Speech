# AI Text-to-Speech Platform

A full-stack AI-powered Text-to-Speech application that converts written content into natural-sounding speech using the [ElevenLabs API](https://elevenlabs.io/).

Built with **React, Java 21, Spring Boot, and REST APIs**, this project demonstrates frontend development, backend API integration, third-party service integration, and cloud deployment.

## Live Demo

**[Launch AI Text-to-Speech Application](https://text-to-speech-tau-drab.vercel.app/)**

**GitHub Repository:** [Abhishekkp04/Text_To_Speech](https://github.com/Abhishekkp04/Text_To_Speech)

## Features

- Convert written text into natural-sounding speech.
- Select male and female voices.
- Choose available voices from a dropdown.
- Language selection.
- Customize voice stability.
- Adjust voice similarity.
- Preview and play generated audio.
- Adjust playback speed (0.5x–2x).
- Download generated speech as an MP3 file.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, JavaScript, Tailwind CSS, Vite |
| Backend | Java 21, Spring Boot |
| API communication | REST API, HTTP |
| HTTP client | RestTemplate |
| External service | ElevenLabs Text-to-Speech API |
| Frontend deployment | Vercel |
| Backend deployment | Render |
| Version control | Git, GitHub |

## System Architecture

```text
       USER
        |
        v
+----------------------+
|   React Frontend     |
|   Vite               |
|   Deployed on Vercel |
+----------------------+
        |
        | HTTP / REST API
        v
+----------------------+
|   Spring Boot        |
|   Java 21 Backend    |
|   Deployed on Render |
+----------------------+
        |
        | API Request
        v
+----------------------+
|   ElevenLabs API     |
|   AI Voice Generation|
+----------------------+
        |
        | Generated Audio
        v
+----------------------+
|   Spring Boot        |
|   Returns MP3 Audio  |
+----------------------+
        |
        v
+----------------------+
|   React Frontend     |
|   Playback / Download|
+----------------------+
```

## Project Structure

```text
Text_To_Speech/
│
├── back_end/
│   └── text-to-speech-backend/
│       ├── src/
│       │   └── main/
│       │       ├── java/
│       │       │   └── com/tts/
│       │       │       ├── controller/
│       │       │       ├── dto/
│       │       │       └── service/
│       │       └── resources/
│       ├── Dockerfile
│       ├── pom.xml
│       └── mvnw
│
├── front_end/
│   └── text-to-speech-frontend/
│       ├── public/
│       ├── src/
│       │   ├── assets/
│       │   ├── services/
│       │   ├── App.jsx
│       │   └── App.css
│       ├── package.json
│       └── vite.config.js
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Install the following:

- Java Development Kit (JDK) 21
- Node.js and npm
- Git
- ElevenLabs API key

### 1. Clone the repository

```bash
git clone https://github.com/Abhishekkp04/Text_To_Speech.git
cd Text_To_Speech
```

### 2. Configure the backend

Navigate to the backend directory:

```bash
cd back_end/text-to-speech-backend
```

Configure your ElevenLabs API key as an environment variable.

**Windows PowerShell:**

```powershell
$env:ELEVENLABS_API_KEY="your_api_key"
```

**macOS / Linux:**

```bash
export ELEVENLABS_API_KEY="your_api_key"
```

Run the Spring Boot application:

```bash
./mvnw spring-boot:run
```

On Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

The backend will run at:

`http://localhost:8080`

### 3. Configure the frontend

Open another terminal and navigate to:

```bash
cd front_end/text-to-speech-frontend
```

Install dependencies:

```bash
npm install
```

For local development, configure the API base URL in:

`src/services/ttsService.js`

Use:

```javascript
const API_BASE_URL = "http://localhost:8080/api/tts";
```

Start the development server:

```bash
npm run dev
```

Open:

`http://localhost:5173`

## Backend API Endpoints

Base URL:

`/api/tts`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check backend health |
| GET | `/config-check` | Check API key configuration |
| GET | `/voices` | Retrieve available voices |
| GET | `/voices/filter?gender=male` | Retrieve male voices |
| GET | `/voices/filter?gender=female` | Retrieve female voices |
| POST | `/preview` | Preview submitted text |
| POST | `/generate` | Generate speech audio |

### Speech Generation

**Endpoint:**

```http
POST /api/tts/generate
```

**Example request:**

```json
{
  "text": "Hello, welcome to my application.",
  "voiceId": "YOUR_VOICE_ID",
  "languageCode": "en",
  "stability": 0.5,
  "similarityBoost": 0.75
}
```

The endpoint returns generated audio in MP3 format.

## Deployment

The application is deployed using two cloud platforms:

| Component | Platform |
|---|---|
| React frontend | Vercel |
| Spring Boot backend | Render |
| AI speech generation | ElevenLabs |

**Production frontend:**  
https://text-to-speech-tau-drab.vercel.app/

**Production backend:**  
https://text-to-speech-6usy.onrender.com

## Security

- The ElevenLabs API key is configured as a backend environment variable.
- API credentials should never be exposed in frontend code.
- Never commit `.env` files, API keys, or other sensitive credentials to GitHub.

## Learning Outcomes

This project demonstrates practical experience with:

- Full-stack application development.
- Java and Spring Boot REST API development.
- React component-based frontend development.
- Third-party AI API integration.
- HTTP request and response handling.
- JSON data exchange.
- Audio generation and file handling.
- Docker-based backend deployment.
- Cloud deployment and production debugging.
- Git and GitHub version control.

## Future Improvements

- User authentication and account management.
- Speech generation history.
- Additional voice providers.
- Usage tracking and request limits.
- Automated backend and frontend testing.

## Author

**Abhishek**

Full-Stack Development | Java | Spring Boot | React

[GitHub Profile](https://github.com/Abhishekkp04)

---

*An independently developed full-stack project exploring practical applications of AI-powered speech generation.*