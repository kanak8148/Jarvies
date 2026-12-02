// Selecting the start, stop, and speak buttons
const startBtn = document.querySelector("#start");
const stopBtn = document.querySelector("#stop");
const speakBtn = document.querySelector("#speak");

// Initializing the SpeechRecognition API
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

recognition.continuous = true;  // Continuously listen until you manually stop
recognition.interimResults = false;  // Only get the final result
recognition.lang = "en-US";  // You can change this to "hi-IN" for Hindi or other languages

recognition.onstart = function () {
  console.log("Voice recognition activated. You can speak into the microphone.");
};

recognition.onend = function () {
  console.log("Voice recognition has stopped.");
};

// Capture speech result
recognition.onresult = function (event) {
  const current = event.resultIndex;
  const transcript = event.results[current][0].transcript;
  console.log("You said: ", transcript);  // Print out what you said

  // Example: Respond based on the transcript
  if (transcript.toLowerCase().includes("hello")) {
    readOut("Hello! How can I assist you?");
  } else if (transcript.toLowerCase().includes("how are you")) {
    readOut("I'm fine, thank you!");
     }   else if (transcript.includes("open google")) {
      readOut("Opening Google for you.");
      window.open("https://www.google.com", "_blank");
  } else if (transcript.toLowerCase().includes("i love you")) {
    readOut("I love you too!");
  } else if (transcript.toLowerCase().includes("what's up")) {
    readOut("hey bro can you help me.");
  } else if (transcript.toLowerCase().includes("yes bro always for you")) {
    readOut("Nothing special.");
  }  else if (transcript.toLowerCase().includes("yes bro always for you")) {
      readOut("Nothing special.");
      
     
    
   } else {
    readOut("You said: " + transcript);  // Speak out what you said
  }
};

// Start listening when you press the start button
startBtn.addEventListener("click", () => {
  recognition.start();  // Start voice recognition
});

// Stop listening when you press the stop button
stopBtn.addEventListener("click", () => {
  recognition.stop();  // Stop voice recognition
});

// Function to read out a message
function readOut(message) {
  const speech = new SpeechSynthesisUtterance();
  const voices = speechSynthesis.getVoices();

  // Choose a default voice if index 36 is not available
  speech.voice = voices[36] || voices[0];
  speech.text = message;
  speech.volume = 1;

  window.speechSynthesis.speak(speech);
  console.log("Speaking out:", message);
}

// Speak a default message when you press the speak button
speakBtn.addEventListener("click", () => {
  readOut("Hello, I'm your assistant.");
});

// Optionally speak a message when the page loads
window.onload = function() {
  readOut("Ready to assist you.");
};
