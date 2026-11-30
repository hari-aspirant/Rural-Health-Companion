
// HTML Elements

const language = document.getElementById("language");
const micButton = document.getElementById("micButton");
const voiceStatus = document.getElementById("voiceStatus");
const userInput = document.getElementById("userInput");
const chatForm = document.getElementById("chatForm");
const chatBox = document.getElementById("chatBox");
const speakButton = document.getElementById("speakButton");

let lastResponse = "";
let recognition = null;
let listening = false;

// Language Translations

const translations = {
    "en-IN": {
        title: "How can we help you today?",
        welcome: "Speak in your own language.",
        tap: "Tap to Speak",
        listening: "Listening...",
        description: "Tell us your health concern",
        placeholder: "Type your health concern...",
        send: "Send",
        listen: "Listen to Response"
    },

    "ta-IN": {
        title: "உங்களுக்கு எப்படி உதவலாம்?",
        welcome: "உங்கள் மொழியில் பேசுங்கள்.",
        tap: "பேச தொடங்கவும்",
        listening: "கேட்கிறது...",
        description: "உங்கள் உடல்நல பிரச்சனையை கூறுங்கள்",
        placeholder: "உங்கள் பிரச்சனையை உள்ளிடவும்...",
        send: "அனுப்பு",
        listen: "பதிலைக் கேளுங்கள்"
    },

    "hi-IN": {
        title: "हम आपकी कैसे मदद कर सकते हैं?",
        welcome: "अपनी भाषा में बोलें।",
        tap: "बोलने के लिए दबाएं",
        listening: "सुन रहा है...",
        description: "अपनी स्वास्थ्य समस्या बताएं",
        placeholder: "अपनी समस्या लिखें...",
        send: "भेजें",
        listen: "उत्तर सुनें"
    },

    "te-IN": {
        title: "మేము మీకు ఎలా సహాయం చేయగలం?",
        welcome: "మీ భాషలో మాట్లాడండి.",
        tap: "మాట్లాడటానికి నొక్కండి",
        listening: "వింటున్నాను...",
        description: "మీ ఆరోగ్య సమస్యను చెప్పండి",
        placeholder: "మీ సమస్యను నమోదు చేయండి...",
        send: "పంపండి",
        listen: "సమాధానం వినండి"
    },

    "kn-IN": {
        title: "ನಾವು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
        welcome: "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಮಾತನಾಡಿ.",
        tap: "ಮಾತನಾಡಲು ಒತ್ತಿರಿ",
        listening: "ಕೇಳುತ್ತಿದೆ...",
        description: "ನಿಮ್ಮ ಆರೋಗ್ಯ ಸಮಸ್ಯೆಯನ್ನು ತಿಳಿಸಿ",
        placeholder: "ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ನಮೂದಿಸಿ...",
        send: "ಕಳುಹಿಸಿ",
        listen: "ಉತ್ತರವನ್ನು ಕೇಳಿ"
    }
};


// Update Language

function updateLanguage() {
    const selected = translations[language.value];

    document.documentElement.lang = language.value;

    document.getElementById("welcomeTitle")
        .textContent = selected.title;

    document.getElementById("welcomeText")
        .textContent = selected.welcome;

    voiceStatus.textContent = selected.tap;

    document.getElementById("voiceDescription")
        .textContent = selected.description;

    userInput.placeholder = selected.placeholder;

    document.getElementById("sendButton")
        .textContent = selected.send;

    speakButton.textContent = "🔊 " + selected.listen;
}

language.addEventListener("change", updateLanguage);


// Add Messages to Chat Box

function addMessage(message, type) {
    const div = document.createElement("div");

    div.classList.add("message");

    if (type === "user") {
        div.classList.add("user-message");
    } else {
        div.classList.add("bot-message");
    }

    div.textContent = message;

    chatBox.appendChild(div);

    chatBox.scrollTop = chatBox.scrollHeight;
}

// Add clickable healthcare links

function addLink(label, url) {

    const link = document.createElement("a");

    link.textContent = label + " →";
    link.href = url;
    link.className = "health-link";

    if (!url.startsWith("tel:")) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    }

    chatBox.appendChild(link);

    chatBox.scrollTop = chatBox.scrollHeight;
}


// Speech Recognition

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (SpeechRecognition) {

    recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = function () {
        listening = true;

        micButton.classList.add("listening");

        voiceStatus.textContent =
            translations[language.value].listening;
    };

    recognition.onresult = function (event) {

        const transcript =
            event.results[0][0].transcript;

        userInput.value = transcript;
    };

    recognition.onend = function () {

        listening = false;

        micButton.classList.remove("listening");

        voiceStatus.textContent =
            translations[language.value].tap;
    };

    recognition.onerror = function (event) {

        listening = false;

        micButton.classList.remove("listening");

        voiceStatus.textContent =
            "Voice recognition unavailable. Please type.";

        console.log(event.error);
    };
}


// Microphone Button

micButton.addEventListener("click", function () {

    if (!recognition) {
        alert("Voice recognition is unavailable. Try Chrome or Edge, or use text input.");
        return;
    }

    if (listening) {
        recognition.stop();
        return;
    }

    recognition.lang = language.value;

    try {
        recognition.start();
    } catch (error) {
        console.log(error);
    }
});


// Text-to-Speech

function speak(text) {

    if (!text) {
        return;
    }

    if (!("speechSynthesis" in window)) {
        alert("Voice output is not supported.");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = language.value;
    speech.rate = 0.85;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}

speakButton.addEventListener("click", function () {

    if (lastResponse === "") {
        alert("No response available yet.");
        return;
    }

    speak(lastResponse);
});



// Healthcare Chat API

// Healthcare Chat API

let conversationContext = "";

language.addEventListener("change", function () {

    conversationContext = "";
    lastResponse = "";

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }
});


chatForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    const sendButton = document.getElementById("sendButton");
    const selectedLanguage = language.value;

    if (sendButton.disabled) {
        return;
    }

    sendButton.disabled = true;
    language.disabled = true;

    addMessage(message, "user");

    userInput.value = "";

    try {

        const response = await fetch("/api/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message,
                language: selectedLanguage,
                context: conversationContext
            })
        });

        if (!response.ok) {
            throw new Error("Server error");
        }

        const data = await response.json();

        lastResponse = data.response;

        conversationContext = data.context || "";

        addMessage(lastResponse, "bot");


        // Emergency Assistance

        if (data.emergency) {

            const messages =
                chatBox.querySelectorAll(".bot-message");

            const latest = messages[messages.length - 1];

            latest.style.background = "#fee2e2";
            latest.style.color = "#991b1b";
            latest.style.border = "1px solid #dc2626";

            addLink(
                "Call Emergency - 112",
                "tel:112"
            );

            addLink(
                "Call Ambulance - 108 (where available)",
                "tel:108"
            );
        }


        // Healthcare Recommendations

        else if (data.category === "followup") {

            addLink(
                "Find Healthcare Centres",
                "https://www.google.com/maps/search/?api=1&query=Primary+Health+Centre"
            );

            addLink(
                "Consult a Doctor Online",
                "https://esanjeevani.mohfw.gov.in/"
            );
        }


        // Automatically Read Response

        if ("speechSynthesis" in window) {

            speak(lastResponse);
        }

    } catch (error) {

        lastResponse = "";

        addMessage(
            "Unable to connect to the healthcare server. " +
            "If you need urgent help, call 112.",
            "bot"
        );

        console.error(error);

    } finally {

        sendButton.disabled = false;
        language.disabled = false;
    }
});

// Hospital Finder

function openHospitalMap(location) {

    const query = encodeURIComponent(
        "Primary Health Centre and hospital near " + location
    );

    window.open(
        "https://www.google.com/maps/search/?api=1&query=" + query,
        "_blank",
        "noopener,noreferrer"
    );
}


function manualLocation() {

    const location = prompt(
        "Enter your village, town or district:"
    );

    if (location && location.trim()) {

        openHospitalMap(location.trim());
    }
}


function findNearbyHospitals() {

    if (!navigator.geolocation) {

        manualLocation();
        return;
    }

    navigator.geolocation.getCurrentPosition(

        function (position) {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            const url =
                "https://www.google.com/maps/search/hospitals/@" +
                latitude + "," + longitude + ",14z";

            addMessage(
                "Location received. Use the link below to find nearby healthcare facilities.",
                "bot"
            );

            addLink("Find nearby hospitals", url);
        },

        function () {

            manualLocation();
        },

        {
            enableHighAccuracy: false,
            timeout: 10000
        }
    );
}


document.getElementById("hospitalButton")
    .addEventListener("click", function () {

        const choice = confirm(
            "Use your current location?\n\n" +
            "OK - Use GPS location\n" +
            "Cancel - Enter village manually"
        );

        if (choice) {

            findNearbyHospitals();

        } else {

            manualLocation();
        }
    });

// Online Doctor Consultation

document.getElementById("doctorButton")
    .addEventListener("click", function () {

        window.open(
            "https://esanjeevani.mohfw.gov.in/",
            "_blank",
            "noopener,noreferrer"
        );
    });


// Government Healthcare Schemes


// Government Healthcare Schemes

document.getElementById("schemeButton")
    .addEventListener("click", function () {

        lastResponse =
            "Government Healthcare Services:\n\n" +

            "1. Ayushman Bharat PM-JAY\n" +
            "Hospitalisation coverage for eligible families.\n\n" +

            "2. Ayushman Arogya Mandir\n" +
            "Primary healthcare services.\n\n" +

            "3. eSanjeevani\n" +
            "Online doctor consultation services.\n\n" +

            "Visit the official websites to check eligibility " +
            "and service availability.";

        addMessage(lastResponse, "bot");

        addLink(
            "Ayushman Bharat PM-JAY",
            "https://pmjay.gov.in/"
        );

        addLink(
            "Ayushman Arogya Mandir",
            "https://aam.mohfw.gov.in/"
        );

        addLink(
            "eSanjeevani Teleconsultation",
            "https://esanjeevani.mohfw.gov.in/"
        );
    });


// Emergency Assistance


// Emergency Assistance

document.getElementById("emergencyButton")
    .addEventListener("click", function () {

        lastResponse =
            "EMERGENCY ASSISTANCE\n\n" +

            "112 - National Emergency Helpline\n" +
            "108 - Ambulance service where available\n\n" +

            "If someone has severe breathing difficulty, " +
            "chest pain, unconsciousness or severe bleeding, " +
            "seek emergency medical assistance immediately.";

        addMessage(lastResponse, "bot");

        addLink("Call Emergency - 112", "tel:112");

        addLink("Call Ambulance - 108", "tel:108");
    });



// Initial Setup

updateLanguage();
// Clear Conversation

document.getElementById("clearButton")
    .addEventListener("click", function () {

        chatBox.innerHTML = "";

        conversationContext = "";
        lastResponse = "";
        userInput.value = "";

        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }

        addMessage(
            translations[language.value].title,
            "bot"
        );
    });
