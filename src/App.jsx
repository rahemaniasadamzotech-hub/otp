import React, { useEffect, useState } from "react";

function App() {
  const [otp, setOtp] = useState("");
  const [userOtp, setUserOtp] = useState("");
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let interval;

    if (seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [seconds]);

  const generateOtp = () => {
    const newOtp = Math.floor(100000 + Math.random() * 900000);

    setOtp(newOtp.toString());
    setUserOtp("");
    setSeconds(120);

    alert(`OTP : ${newOtp}`);
  };

  const verifyOtp = () => {
    if (!otp) {
      alert("Generate OTP first");
      return;
    }

    if (seconds === 0) {
      alert("OTP Expired");
      return;
    }

    if (userOtp === otp) {
      alert("OTP Verified");
    } else {
      alert("Wrong OTP");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>OTP Verification</h2>

      <input
        type="text"
        placeholder="Enter OTP"
        value={userOtp}
        onChange={(e) => setUserOtp(e.target.value)}
      />

      <div style={{ marginTop: "15px" }}>
        <button onClick={generateOtp}>
          Generate OTP
        </button>

        <button
          onClick={verifyOtp}
          style={{ marginLeft: "10px" }}
        >
          Verify OTP
        </button>
      </div>

      {seconds > 0 && (
        <p style={{ marginTop: "20px" }}>
          Time Left: {Math.floor(seconds / 60)}:
          {String(seconds % 60).padStart(2, "0")}
        </p>
      )}

      {otp && seconds === 0 && (
        <p style={{ color: "red" }}>
          OTP Expired
        </p>
      )}
    </div>
  );
}

export default App;