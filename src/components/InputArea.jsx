import React, { useState } from "react";

function InputArea(props) {

  const [inputText, setInputText] = useState("");

  function handleChange(event) {
    setInputText(event.target.value)
    console.log("Change");
  }

  function addItem() {
    console.log("Add item");
  }
  return (
    <div className="form">
      <div className="input-button-group">
        <input className="flex-input" autoFocus id="inputText" onChange={handleChange} type="text" value={inputText} />
        <button className="content-width-button" onClick={()=>{
          props.add(inputText);
          setInputText("");
          document.getElementById("inputText").focus();
        }}>
          <span>Add</span>
        </button>
      </div>
    </div>
  );
}

export default InputArea;
