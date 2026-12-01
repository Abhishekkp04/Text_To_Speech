# AI Text-to-Speech Application

An AI-powered Text-to-Speech application built using React, Spring Boot, and the ElevenLabs API. It converts written text into natural-sounding speech with customizable voice settings.

## Features

- Text-to-speech generation
- Male and female voice selection
- Language selection
- Voice selection dropdown
- Voice stability control
- Voice similarity control
- Audio playback
- Playback speed adjustment (0.5x–2x)
- MP3 audio download

## Technology Stack

### Frontend
- React
- JavaScript
- Tailwind CSS
- Vite

### Backend
- Java
- Spring Boot
- REST API
- RestTemplate

### External API
- ElevenLabs Text-to-Speech API

## Project Structure

```text
AI-Text-to-Speech/
├── .gitignore
├── README.md
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
└── backend/
    ├── src/
    └── pom.xml
```

## Prerequisites

- Java Development Kit (JDK)
- Node.js and npm
- Eclipse IDE or another Java IDE
- Visual Studio Code
- ElevenLabs API key

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd AI-Text-to-Speech
```

### 2. Run the backend

- Open the backend project in Eclipse.
- Configure the `ELEVENLABS_API_KEY` environment variable.
- Run the Spring Boot application.

The backend runs at:

`http://localhost:8080`

### 3. Run the frontend

Open a terminal inside the frontend folder:

```bash
npm install
npm run dev
```

Open:

`http://localhost:5173`

## Environment Configuration

The ElevenLabs API key must be stored securely as an environment variable.

```text
ELEVENLABS_API_KEY=your_api_key
```

Never commit your actual API key or other secrets to GitHub.

## Author

Abhishek

## Project Status

Core features implemented and tested locally. Deployment is planned.