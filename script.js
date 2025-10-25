const listenBtn = document.querySelector("#bottom button");
const voiceSelect = document.querySelector("#bottom select");

let speech = new SpeechSynthesisUtterance();

window.speechSynthesis.onvoiceschanged =  ()=>{
    let voices = window.speechSynthesis.getVoices();
    console.log(voices);
    speech.voice = voices[0];

    voices.forEach( (voice,i) =>{
        voiceSelect.options[i] = new Option ( voice.name , i)
    })

    voiceSelect.addEventListener( "change" , ()=>{
        speech.voice = voices[voiceSelect.value];
    })


}

//if we don't use onvoiceschanges , it may show an empty array because voices are not loaded yet
// let voices = window.speechSynthesis.getVoices();
// console.log(voices);

listenBtn.addEventListener( "click", ()=>{
    speech.text  = document.querySelector("textarea").value;
    speechSynthesis.speak(speech);
})