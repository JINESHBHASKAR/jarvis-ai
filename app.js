const btn = document.querySelector('.talk');
const content = document.querySelector('.content');

function speak(text) {
    const text_speak = new SpeechSynthesisUtterance(text);

    text_speak.rate = 1;
    text_speak.volume = 1;
    text_speak.pitch = 1;

    window.speechSynthesis.speak(text_speak);
}

function wishMe() {
    var day = new Date();
    var hour = day.getHours();

    if (hour >= 0 && hour < 12) {
        speak("Good Morning! How can I assist you today?");
    } else if (hour >= 12 && hour < 17) {
        speak("Good Afternoon! How may I help you?");
    } else {
        speak("Good Evening! What can I do for you?");
    }
}

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

// Start recognition automatically on page load
window.addEventListener('load', () => {
    speak("Hello! I am JARVIS, your virtual assistant. Initializing...");
    wishMe();
    recognition.start();
    content.textContent = "I'm listening. Please say something...";
});

// Make recognition continuous
recognition.onend = () => {
    recognition.start();
};

recognition.onresult = (event) => {
    const currentIndex = event.resultIndex;
    const transcript = event.results[currentIndex][0].transcript;
    content.textContent = `You said: "${transcript}"`;
    takeCommand(transcript.toLowerCase());
};

// Remove the button click event (no need to click to start listening)
// btn.addEventListener('click', () => {
//     content.textContent = "Listening...";
//     recognition.start();
// });

function takeCommand(message) {
    if (message.includes('hey') || message.includes('hello')) {
        speak("Hello! How can I help you today?");
    } else if (message.includes("open google")) {
        speak("Sure, opening Google for you.");
        window.open("https://google.com", "_blank");
    } else if (message.includes("open youtube")) {
        speak("Opening Youtube. Enjoy your videos!");
        window.open("https://youtube.com", "_blank");
    } else if (message.includes("open facebook")) {
        speak("Opening Facebook. Stay connected!");
        window.open("https://facebook.com", "_blank");
    } else if (message.includes('what is') || message.includes('who is') || message.includes('what are')) {
        speak("Let me search that for you.");
        window.open(`https://www.google.com/search?q=${message.replace(" ", "+")}`, "_blank");
        const finalText = "Here is what I found on the internet regarding " + message;
        speak(finalText);
    } else if (message.includes('wikipedia')) {
        speak("Searching Wikipedia for you.");
        window.open(`https://en.wikipedia.org/wiki/${message.replace("wikipedia", "").trim()}`, "_blank");
        const finalText = "Here is what I found on Wikipedia regarding " + message;
        speak(finalText);
    } else if (message.includes('time')) {
        const time = new Date().toLocaleString(undefined, { hour: "numeric", minute: "numeric" });
        const finalText = "The current time is " + time;
        speak(finalText);
    } else if (message.includes('date')) {
        const date = new Date().toLocaleString(undefined, { month: "short", day: "numeric" });
        const finalText = "Today's date is " + date;
        speak(finalText);
    } else if (message.includes('calculator')) {
        speak("Opening Calculator for you.");
        window.open('Calculator:///', '_blank');
    } else if (message.includes('thank you') || message.includes('thanks')) {
        speak("You're welcome! Let me know if you need anything else.");
    } else if (message.includes('how are you')) {
        speak("I'm just a program, but I'm here to help you!");
    } else {
        speak("Sorry, I didn't quite catch that. Let me search it for you.");
        window.open(`https://www.google.com/search?q=${message.replace(" ", "+")}`, "_blank");
        const finalText = "I found some information for " + message + " on Google.";
        speak(finalText);
    }
}