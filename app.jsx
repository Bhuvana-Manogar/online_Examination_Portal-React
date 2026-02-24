import React, { useEffect, useRef, useState } from "react";

function ExamPage() {
  const inputRef = useRef(null);
  const timerRef = useRef(null);
  const timeCounter = useRef(0); // does NOT cause re-render

  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [displayTime, setDisplayTime] = useState(0); 
  // only for UI display

  // ✅ 1. Auto focus on load
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  // ✅ 2. Start timer efficiently
  useEffect(() => {
    timerRef.current = setInterval(() => {
      timeCounter.current += 1; // updates without re-render

      // Update UI every 1 second
      setDisplayTime(timeCounter.current);
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, []);

  // ✅ 3. Handle submit
  const handleSubmit = () => {
    setSubmitted(true); // disables button instantly
    clearInterval(timerRef.current); // stop timer

    console.log("Answer:", answer);
    console.log("Time Taken:", timeCounter.current, "seconds");

    // send to server here
  };

  return (
    <div>
      <h2>Online Examination</h2>

      <p>Time: {displayTime} seconds</p>

      <textarea
        ref={inputRef}
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Type your answer..."
      />

      <br /><br />

      <button onClick={handleSubmit} disabled={submitted}>
        {submitted ? "Submitted" : "Submit"}
      </button>
    </div>
  );
}

export default ExamPage;