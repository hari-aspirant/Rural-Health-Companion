# Rural Health Companion

A multilingual, voice-enabled healthcare access assistant designed to help rural communities in India access essential healthcare information and services.

## Problem Statement

People in rural communities often face language barriers, limited digital literacy, and difficulties accessing healthcare facilities and government healthcare services.

## Our Solution

Rural Health Companion provides a simple, voice-enabled interface through which users can communicate in their preferred language, receive basic healthcare access guidance, and connect with available healthcare services.

## Key Features

- Voice-based interaction and text input.
- Multilingual healthcare guidance.
- Context-based follow-up questions.
- Keyword-based emergency warning recognition.
- GPS and manual location-based hospital search.
- Government healthcare scheme information.
- eSanjeevani teleconsultation access.
- Emergency calling links.
- Text-to-speech responses.
- No paid AI APIs or API keys required.
- Docker-based deployment.

## Supported Languages

- English
- Tamil
- Hindi
- Telugu
- Kannada

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Python, Flask |
| Guidance Engine | Rule-based keyword recognition |
| Voice Input | Web Speech API |
| Voice Output | Speech Synthesis API |
| Location | Browser Geolocation API |
| Healthcare Search | Google Maps |
| Deployment | Docker and Docker Compose |

## Run the Application

### Using Docker

Prerequisite: Docker and Docker Compose.

```bash
docker compose up --build
```

Open http://localhost:3000 in your browser.

No API keys or .env file are required.

### Running Locally

```bash
pip install -r requirements.txt
python app.py
```

Open http://localhost:3000 in your browser.

## Project Structure

```text
Rural-Health-Companion/
├── app.py
├── healthcare_engine.py
├── requirements.txt
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── .gitignore
├── .env.example
├── README.md
├── templates/
│   └── index.html
└── static/
    ├── style.css
    └── script.js
```

## Dependencies and Cost

The application uses open-source software and browser-based APIs. No paid AI API subscription is required.

Voice recognition, location-based searches and external healthcare services may require internet connectivity. Text-based rule-driven guidance remains available when the application is running locally without internet access.

## Limitations

- The application is a rule-based prototype, not a medically validated diagnostic system.
- Emergency keyword recognition cannot identify every emergency.
- Voice recognition depends on browser and language support.
- External healthcare service availability is not guaranteed.
- Some interface elements and service information