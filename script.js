const display = document.getElementById("display");

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
    document.getElementById("voiceText").innerText = "";
}

function calculate(){

    try{

        let expression = display.value;
        let result = eval(expression);

        display.value = result;

        let voiceExpression = expression
            .replace(/\+/g," plus ")
            .replace(/-/g," minus ")
            .replace(/\*/g," multiplied by ")
            .replace(/\//g," divided by ");

        speakResult(voiceExpression,result);

    }
    catch{

        speakText("Invalid calculation");

    }
}

function speakResult(expression,result){

    let message =
        expression + " equals " + result;

    speakText(message);
}

function speakText(text){

    let speech =
        new SpeechSynthesisUtterance(text);

    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;

    window.speechSynthesis.speak(speech);
}

function startListening(){

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if(!SpeechRecognition){

        alert("Speech Recognition is not supported.");
        return;
    }

    const recognition =
        new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.start();

    document.getElementById("voiceText")
        .innerText = "Listening...";

    recognition.onresult = function(event){

    let text =
        event.results[0][0].transcript
        .toLowerCase();

    document.getElementById("voiceText")
        .innerText = "You Said: " + text;

    // Voice Clear Commands
    if(
        text.includes("clear") ||
        text.includes("reset") ||
        text.includes("erase")
    ){
        display.value = "";

        speakText("Calculator cleared");

        document.getElementById("voiceText")
            .innerText = "Calculator Cleared";

        return;
    }

    let expression = text
        .replace(/plus/g,"+")
        .replace(/minus/g,"-")
        .replace(/times/g,"*")
        .replace(/multiplied by/g,"*")
        .replace(/into/g,"*")
        .replace(/divided by/g,"/")
        .replace(/divide by/g,"/");

    try{

        let result = eval(expression);

        display.value = result;

        speakResult(text,result);

    }
    catch{

        speakText(
            "Sorry, I could not calculate that."
        );
    }
};
}
document.addEventListener("keydown",function(event){

    const allowed =
        "0123456789+-*/.";

    if(allowed.includes(event.key)){

        display.value += event.key;
    }

    if(event.key === "Enter"){

        calculate();
    }

    if(event.key === "Backspace"){

        display.value =
            display.value.slice(0,-1);
    }
});