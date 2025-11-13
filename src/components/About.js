import React, { useState } from 'react'

export default function About() {
  const [myStyle, setMyStyle] = useState({
    backgroundColor: "skyblue",
    color: "white",
  });

  const [btnText, setBtnText] = useState("Enable dark mode");

  const toggleStyle = () => {
    if (myStyle.color === "white") {
      setMyStyle({
        color: "black",
        backgroundColor: "pink",
        border: '1px solid cyan'
      });
      setBtnText("Enable light mode");
    } else {
      setMyStyle({
        color: "grey",
        backgroundColor: "pink",
      });
      setBtnText("Enable dark mode");
    }
  };

  return (
    <>
      <div className="container" style={myStyle}>
        <h1>About Us</h1>
        <div>
          <div
            className="accordion accordion-flush"
            id="accordionFlushExample"
            style={myStyle}
          >
            <div className="accordion-item" style={myStyle}>
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#flush-collapseOne"
                  aria-expanded="false"
                  aria-controls="flush-collapseOne"
                >
                  Accordion Item #1
                </button>
              </h2>
              <div
                id="flush-collapseOne"
                className="accordion-collapse collapse"
                data-bs-parent="#accordionFlushExample"
              >
                <div className="accordion-body" style={myStyle}>
                 
                </div>
              </div>
            </div>

            <div className="accordion-item" style={myStyle}>
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#flush-collapseTwo"
                  aria-expanded="false"
                  aria-controls="flush-collapseTwo"
                >
                  Accordion Item #2
                </button>
              </h2>
              <div
                id="flush-collapseTwo"
                className="accordion-collapse collapse"
                data-bs-parent="#accordionFlushExample"
              >
                <div className="accordion-body" style={myStyle}>
                 
                </div>
              </div>
            </div>

            <div className="accordion-item" style={myStyle}>
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#flush-collapseThree"
                  aria-expanded="false"
                  aria-controls="flush-collapseThree"
                >
                  Accordion Item #3
                </button>
              </h2>
              <div
                id="flush-collapseThree"
                className="accordion-collapse collapse"
                data-bs-parent="#accordionFlushExample"
              >
                <div className="accordion-body" style={myStyle}>
                  Placeholder content for this accordion, which is intended to
                  demonstrate the <code>.accordion-flush</code> className.
                </div>
              </div>
            </div>

            <div className="container mx-3">
              <button
                onClick={toggleStyle}
                type="button"
                className="btn btn-primary"
              >
                {btnText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
