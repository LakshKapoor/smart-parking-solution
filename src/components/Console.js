import React, { useState, useEffect } from "react";

const Console = () => {
  const [currentDate, setCurrentDate] = useState("");
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setCurrentDate(
        now.toLocaleDateString("en-IN", {
          weekday: "short",
          timeZoneName: "short",
          year: "numeric",
          month: "short",
          day: "2-digit",
        })
      );
      setCurrentTime(now.toLocaleTimeString("en-IN", { hour12: false }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.console}>
      <div style={styles.consoleText}>
        GNU/LINUX 4.15.0-26_generic x86-64
        <br />
        KaranOS v. 7.0.4.8920_nightly aris abui 2020
        <br />
        {">_ Command-line user interface installed on device XNJI910323NP"}
        <br />
        {">_ Initiating completed."}
      </div>
      <div style={styles.centeredText}>
        <div style={styles.date}>
          {currentDate}
          <br />
          {currentTime}
        </div>
        <div style={styles.vitals}>
          [Battery 92% CHARGING] [Memory 54%] [Storage 10%]
        </div>
      </div>
    </div>
  );
};

const styles = {
  console: {
    border: "2px solid #f8f8ff",
    backgroundColor: "#000",
    color: "#f8f8ff",
    padding: "2px 10px",
    margin: "5px",
  },
  consoleText: {
    marginTop: "10px",
  },
  centeredText: {
    textAlign: "center",
  },
  vitals: {
    marginBottom: "10px",
  },
  date: {
    fontSize: "28px",
    fontWeight: "600",
  },
};

export default Console;
