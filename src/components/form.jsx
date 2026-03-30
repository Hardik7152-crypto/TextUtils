
import React, { useState } from 'react'
// import './form.css'
const form = () => {
    const handleUpLower = () => {
        let newText = text.toLowerCase();
        setText(newText)
    }
    const handleUpUpper = () => {
        let newText = text.toUpperCase();
        setText(newText)
    }
    const handleOnChange = (event) => {
        setText(event.target.value);
    }
    const removeExtraSpaces = (text) => {
        return text.replace(/\s+/g, ' ').trim();
    }
    const handleCopy = () => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  }
  const handleClear = () => {
  setText("");
}
  const toSentenceCase = (text) => {
  return text
    .toLowerCase()
    .split(/([.!?]\s*)/) // keep punctuation
    .map((part, index) => {
      if (index % 2 === 0) {
        return part.charAt(0).toUpperCase() + part.slice(1);
      }
      return part;
    })
    .join('');
};
 
    const [text, setText] = useState("");
    return (
        <>
            <div>
                <div className="mb-3, container my-3 ">
                    <label htmlFor="exampleFormControlTextarea1" className="form-label"><h2>Write text here...</h2></label>
                    <textarea className="form-control border border-1 border-dark " value={text} onChange={handleOnChange} id="exampleFormControlTextarea1" rows="9"></textarea>
                </div>
                <button type="button" className="btn btn-primary mx-2  my-2" onClick={handleUpLower}>Convert To Lowercase</button>
                <button type="button" className="btn btn-primary mx-2  my-2" onClick={handleUpUpper}>Convert To Uppercase</button>
                <button type="button" className="btn btn-primary mx-2  my-2" onClick={() => setText(removeExtraSpaces(text))}>Remove Extra Spaces</button>
<button type="button" className="btn btn-primary mx-2 my-2 " onClick={() => setText(toSentenceCase(text))}>Convert to Sentence Case</button>
<button type="button" className="btn btn-primary mx-2 my-2" onClick={() => setText("")}>Clear Text</button>
                <button onClick={handleCopy} type="button" className="btn btn-success mx-2 ">
  Copy Text
</button>
<div className="summary my-2">

<h4>TEXT SUMMERY</h4>
<p>{text.trim() === ""
    ? 0
    : text.trim().split(/\s+/).length} Words and {text.length} Characters</p>
</div>
            </div>
        </>
    )
}

export default form
