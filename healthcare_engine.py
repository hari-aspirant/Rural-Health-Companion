
# Supported health concern keywords

symptoms = {
    "fever": [
        "fever", "temperature", "காய்ச்சல்",
        "बुखार", "జ్వరం", "ಜ್ವರ"
    ],

    "cough": [
        "cough", "இருமல்",
        "खांसी", "దగ్గు", "ಕೆಮ್ಮು"
    ],

    "headache": [
        "headache", "தலைவலி",
        "सिरदर्द", "తలనొప్పి", "ತಲೆನೋವು"
    ],

    "stomach": [
        "stomach pain", "abdominal pain",
        "வயிற்று வலி", "पेट दर्द",
        "కడుపు నొప్పి", "ಹೊಟ್ಟೆ ನೋವು"
    ]
}


# Emergency warning keywords

emergency_keywords = [
    "chest pain",
    "difficulty breathing",
    "cannot breathe",
    "severe bleeding",
    "unconscious",
    "மார்பு வலி",
    "மூச்சுத்திணறல்",
    "மூச்சு விட முடியவில்லை",
    "सीने में दर्द",
    "सांस लेने में तकलीफ",
    "ఛాతీ నొప్పి",
    "శ్వాస తీసుకోవడంలో ఇబ్బంది",
    "ಎದೆ ನೋವು",
    "ಉಸಿರಾಟದ ತೊಂದರೆ"
]


# Multilingual responses

responses = {
    "en-IN": {
        "emergency":
            "Your message mentions a possible emergency warning "
            "sign. Seek immediate medical assistance. "
            "Call 112. Do not wait for an online consultation.",

        "fever":
            "You mentioned fever. Please contact a healthcare "
            "professional for assessment. How many days have "
            "you had fever?",

        "cough":
            "You mentioned cough. A healthcare professional "
            "can assess your concern. How long have you "
            "had this cough?",

        "headache":
            "You mentioned headache. Please consult a healthcare "
            "professional. When did the headache begin?",

        "stomach":
            "You mentioned stomach pain. Please consult a "
            "healthcare professional. When did the pain begin?",

        "followup":
            "Thank you for the additional information. "
            "Please share these details with a healthcare "
            "professional. You can use Find Hospitals to "
            "locate a healthcare centre.",

        "default":
            "I could not clearly understand your health concern. "
            "Please describe it in more detail or contact "
            "a healthcare professional."
    },

    "ta-IN": {
        "emergency":
            "உங்கள் செய்தியில் அவசர மருத்துவ உதவி தேவைப்படக்கூடிய "
            "அறிகுறி உள்ளது. உடனடியாக மருத்துவ உதவியை நாடுங்கள். "
            "112 என்ற எண்ணை அழைக்கவும்.",

        "fever":
            "உங்களுக்கு காய்ச்சல் இருப்பதாக கூறியுள்ளீர்கள். "
            "மருத்துவரை அணுகவும். எத்தனை நாட்களாக காய்ச்சல் உள்ளது?",

        "cough":
            "உங்களுக்கு இருமல் இருப்பதாக கூறியுள்ளீர்கள். "
            "மருத்துவரை அணுகவும். எத்தனை நாட்களாக இருமல் உள்ளது?",

        "headache":
            "தலைவலி இருப்பதாக கூறியுள்ளீர்கள். "
            "மருத்துவரை அணுகவும். தலைவலி எப்போது தொடங்கியது?",

        "stomach":
            "வயிற்று வலி இருப்பதாக கூறியுள்ளீர்கள். "
            "மருத்துவரை அணுகவும். வலி எப்போது தொடங்கியது?",

        "followup":
            "தகவலுக்கு நன்றி. இந்த விவரங்களை மருத்துவரிடம் "
            "தெரிவிக்கவும். அருகிலுள்ள மருத்துவமனையை தேடலாம்.",

        "default":
            "உங்கள் உடல்நல பிரச்சனையை தெளிவாக கூறுங்கள். "
            "மருத்துவரின் ஆலோசனையை பெறவும்."
    },

    "hi-IN": {
        "emergency":
            "यह आपातकालीन स्थिति हो सकती है। "
            "तुरंत चिकित्सा सहायता लें और 112 पर कॉल करें।",

        "fever":
            "आपने बुखार बताया है। डॉक्टर से संपर्क करें। "
            "आपको कितने दिनों से बुखार है?",

        "cough":
            "आपने खांसी बताई है। डॉक्टर से संपर्क करें। "
            "आपको कितने दिनों से खांसी है?",

        "headache":
            "आपने सिरदर्द बताया है। डॉक्टर से संपर्क करें। "
            "सिरदर्द कब शुरू हुआ?",

        "stomach":
            "आपने पेट दर्द बताया है। डॉक्टर से संपर्क करें। "
            "दर्द कब शुरू हुआ?",

        "followup":
            "जानकारी के लिए धन्यवाद। ये विवरण डॉक्टर को बताएं। "
            "आप नजदीकी स्वास्थ्य केंद्र खोज सकते हैं।",

        "default":
            "कृपया अपनी स्वास्थ्य समस्या विस्तार से बताएं। "
            "डॉक्टर से सलाह लें।"
    },

    "te-IN": {
        "emergency":
            "ఇది అత్యవసర పరిస్థితి కావచ్చు. వెంటనే వైద్య "
            "సహాయం పొందండి. 112 కు కాల్ చేయండి.",

        "fever":
            "మీకు జ్వరం ఉందని చెప్పారు. వైద్యుడిని సంప్రదించండి. "
            "ఎన్ని రోజులుగా జ్వరం ఉంది?",

        "cough":
            "మీకు దగ్గు ఉందని చెప్పారు. వైద్యుడిని సంప్రదించండి. "
            "ఎన్ని రోజులుగా దగ్గు ఉంది?",

        "headache":
            "మీకు తలనొప్పి ఉందని చెప్పారు. వైద్యుడిని సంప్రదించండి. "
            "తలనొప్పి ఎప్పుడు ప్రారంభమైంది?",

        "stomach":
            "మీకు కడుపు నొప్పి ఉందని చెప్పారు. వైద్యుడిని "
            "సంప్రదించండి. నొప్పి ఎప్పుడు ప్రారంభమైంది?",

        "followup":
            "సమాచారానికి ధన్యవాదాలు. ఈ వివరాలను వైద్యుడికి "
            "తెలియజేయండి. సమీప ఆరోగ్య కేంద్రాన్ని వెతకండి.",

        "default":
            "దయచేసి మీ ఆరోగ్య సమస్యను వివరించండి. "
            "వైద్యుడిని సంప్రదించండి."
    },

    "kn-IN": {
        "emergency":
            "ಇದು ತುರ್ತು ಪರಿಸ್ಥಿತಿಯಾಗಿರಬಹುದು. ತಕ್ಷಣ ವೈದ್ಯಕೀಯ "
            "ಸಹಾಯ ಪಡೆಯಿರಿ. 112 ಗೆ ಕರೆ ಮಾಡಿ.",

        "fever":
            "ನಿಮಗೆ ಜ್ವರ ಇರುವುದಾಗಿ ತಿಳಿಸಿದ್ದೀರಿ. ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ. "
            "ಎಷ್ಟು ದಿನಗಳಿಂದ ಜ್ವರ ಇದೆ?",

        "cough":
            "ನಿಮಗೆ ಕೆಮ್ಮು ಇರುವುದಾಗಿ ತಿಳಿಸಿದ್ದೀರಿ. ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ. "
            "ಎಷ್ಟು ದಿನಗಳಿಂದ ಕೆಮ್ಮು ಇದೆ?",

        "headache":
            "ನಿಮಗೆ ತಲೆನೋವು ಇರುವುದಾಗಿ ತಿಳಿಸಿದ್ದೀರಿ. ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ. "
            "ತಲೆನೋವು ಯಾವಾಗ ಪ್ರಾರಂಭವಾಯಿತು?",

        "stomach":
            "ನಿಮಗೆ ಹೊಟ್ಟೆ ನೋವು ಇರುವುದಾಗಿ ತಿಳಿಸಿದ್ದೀರಿ. ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ. "
            "ನೋವು ಯಾವಾಗ ಪ್ರಾರಂಭವಾಯಿತು?",

        "followup":
            "ಮಾಹಿತಿಗೆ ಧನ್ಯವಾದಗಳು. ಈ ವಿವರಗಳನ್ನು ವೈದ್ಯರಿಗೆ ತಿಳಿಸಿ. "
            "ಹತ್ತಿರದ ಆರೋಗ್ಯ ಕೇಂದ್ರವನ್ನು ಹುಡುಕಿ.",

        "default":
            "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಆರೋಗ್ಯ ಸಮಸ್ಯೆಯನ್ನು ವಿವರಿಸಿ. "
            "ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    }
}


# Detect emergency warning signs

def check_emergency(message):

    for keyword in emergency_keywords:
        if keyword in message:
            return True

    return False


# Identify health concern

def identify_symptom(message):

    for symptom, keywords in symptoms.items():

        for keyword in keywords:

            if keyword in message:
                return symptom

    return None


# Main healthcare guidance function

def generate_response(message, language, previous=""):

    message = message.lower().strip()

    selected = responses.get(
        language,
        responses["en-IN"]
    )

    # Emergency warning signs receive first priority

    if check_emergency(message):

        return {
            "response": selected["emergency"],
            "category": "emergency",
            "emergency": True,
            "context": ""
        }

    # Identify the reported concern

    symptom = identify_symptom(message)

    if symptom:

        return {
            "response": selected[symptom],
            "category": symptom,
            "emergency": False,
            "context": symptom
        }

    # Handle follow-up information

    if previous in symptoms:

        return {
            "response": selected["followup"],
            "category": "followup",
            "emergency": False,
            "context": ""
        }

    # Unrecognized input

    return {
        "response": selected["default"],
        "category": "general",
        "emergency": False,
        "context": ""
    }
