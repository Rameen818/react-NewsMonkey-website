import React, { useState } from "react";
//useState ko import kia hn

export default function Textform(props) {
//function ya chly or settext

//  function tbhi chlata hn Agar aap function ke bahar likhte: To jaise hi page load hota, setText foran chal jata aur page baar-baar reload (infinite loop) hota rehta.

// Function ke andar rakhne ka faida: Ab React ko pata hai ke “Bhai, jab user button par click kare, sirf tabhi clickHandle ko chalana aur text ko 'Welcome to write text!' banana.”

function clickUpHandle(){
console.log("clicked!" + text);
let word=text.toUpperCase();
setText(word);

}
function colorChange(){
setColor({
color: 'blue'

})
}


function ClickLower(){
let word=text.toLowerCase();
setText(word);
}
function clickClear(){
let word='';
setText(word);
}

const speakHandle = () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  
  if (!SpeechRecognition) {
    alert("Aap ka browser speech recognition support nahi karta. Chrome use karein!");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = 'en-US'; // English ke liye (Urdu ke liye 'ur-PK' kar dein)
  
  // Jab microphone on ho
  recognition.onstart = () => {
    console.log("Listening... Boliye!");
  };

  // Jab aap bolna band karein aur browser text convert kare
  recognition.onresult = (event) => {
    // Sahi tareeqa transcript nikalne ka:
    const spokenText = event.results[0][0].transcript; 
    console.log("Aap ne bola:", spokenText);
    
    // State update karein
    setText((prevText) => prevText + " " + spokenText);
  };

  recognition.onerror = (event) => {
    console.error("Speech error:", event.error);
    alert("Koi masla hua hai: " + event.error);
  };

  // Microphone start karein
  recognition.start();
};


const changeHandle=(event)=>{
console.log("changed!");
//ya is lia taky hum jo type kryn wo setText ma save ho or phir screen pr show ho
setText(event.target.value);
}


const [text, setText] = useState("Enter text here!");
// const [color, setColor] = useState({color:'black'
// , background:'white'
// });
//ya text ko set kryne ky lia hn variable ko ly kr

// setText{"new text"}; //correct way to change the state !!!

 return (
<>

<div className="container">
{/* - {text} */ }
<h1 className="text-start " style={{color:props.mode===`dark`?`white`:`black`}}>{props.heading}</h1>
<div className="mb-3"> {/* or humny props.mode ko text pr apply krny ky lia likha phir 
us pr alg sy color hogna to is lia style or conditions use ki hn  */}

{/* text ky lia value or color ky lia style */}
<textarea
  className="form-control"
  value={text}
  
  onChange={changeHandle}
   
    style={{backgroundColor:props.mode===`dark`?`#8e55bc47`:`white`,color:props.mode===`dark`?`white`:`black`}}
  id="myBox"
  rows="8"

></textarea>
</div>
<div className="d-flex gap-3  ">
<button className="btn btn-dark" onClick={clickUpHandle}>Cnvert to Upercase</button>
<button className="btn btn-dark" onClick={ClickLower}>Convert to Lowercase</button>
<button className="btn btn-dark" onClick={colorChange}>Change color</button>
<button className="btn btn-dark" onClick={clickClear}>Clear text</button>
 <button className="btn btn-danger" onClick={speakHandle}>🎤 Speak to Write</button>

</div>
</div>

<div className="container text-start my-3" style={{color:props.mode===`dark`?`white`:`black`}}>
<h4>Your text summary</h4>
<p>{text.split(" ").length} Words and {text.length} Characters</p>
<p>{0.008 * text.split(" ").length} Minutes read</p>
<h5>Preview</h5>
<p>{text}</p>
</div>


</>
);
}
