import React ,{useState} from 'react'


export default function TextForm(props) {
  const handleClick = () =>{
    // console.log("Uppercase was clicked");
    //console.log("Uppercase was clicked" + text);
    let newText = text.toUpperCase();
    setText(newText)
    // setText("u have clickedon handleClick")
    props.showAlert(" ,Converted to Uppercase", "success")
  }

  const handleClickLo = () =>{
    let newText = text.toLowerCase();
    setText(newText)
    props.showAlert(" ,Converted to Lowercase", "success")
  }

  const handleClear = () =>{
    let newText =" ";
    setText(newText)
    props.showAlert(" ,The text is cleared", "success")
  }

  const handleReverse = () => {
  let newText = text.split("").reverse().join("");
  setText(newText);
  props.showAlert(" ,The text is Reversed", "success")
};

  const handleCopy =() => {
    let text = document.getElementById("myBox");
    text.select();
    navigator.clipboard.writeText(text.value);
    props.showAlert(" ,Text is copied", "success")
  }

  const handleExtraSpace =() =>{
    let newText = text.split(/[ ]+/);
    setText(newText.join(" "))
    props.showAlert(" ,Extra space is removed", "success")
  }
  const handleOnChange =(event) =>{
    // console.log("Uppercase")
    setText(event.target.value);
  }
    
  const [text, setText] = useState("");
//  text="newText"//wrong way to change the state
//   setText("newText")//correct way to change the state

  const handleFocus = (event) => {
    event.target.placeholder = ""; // 👈 remove placeholder when clicked
  };
  return (
    <>
    <div className="container " style={{color:props.mode === 'dark' ? 'white' : 'black'}}>
        <h2>{props.heading}</h2>
      <div className="mb-3">    
      {/* <label for="myBox" class="form-label">Example textarea</label> */}
      <textarea className="form-control mb-3 " value={text} onChange={handleOnChange} style={{backgroundColor:props.mode === 'light' ? 'dark' : 'light'}} id="myBox" rows="8" ></textarea>
      <button className="btn btn-primary mx-2" onClick={handleClick}>Convert to Uppercase</button>
      <button className="btn btn-primary mx-2" onClick={handleClickLo}>Convert to Lowercase</button>
      <button className="btn btn-primary mx-2" onClick={handleClear}>Clear Text</button>
      <button className="btn btn-primary mx-2" onClick={handleReverse}>Reverse Text</button>
      <button className="btn btn-primary mx-2" onClick={handleCopy}>Copy Text</button>
      <button className="btn btn-primary mx-2" onClick={handleExtraSpace}>Remove Extra Space</button>
      <div className="container mb-6" style={{color:props.mode === 'dark' ? 'white' : 'black'}} >
        <h2>Your text summary</h2>
        <p>{text.split(" ").length} words {text.length} characters</p>
        <p>{0.008 * text.split(" ").length} Minutes read</p>
        <h2>Preview</h2>
        <p>{text.length>0?text:"Enter something in Textbox to preview it here"}</p>
        
      </div>

</div>
    </div>
    </>
  )
}
