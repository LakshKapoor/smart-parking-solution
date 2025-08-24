import React, { useState } from "react";

const AreaAnalyser = () => {
  const [image, setImage] = useState(null);
  const [showOverlay, setShowOverlay] = useState(false);
  const [showConsoleText, setShowConsoleText] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result);
        setTimeout(() => {
          setShowOverlay(true);
          setShowConsoleText(true);
        }, 5000); // Show overlay and console text after 5 seconds
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.leftDiv}>
        {!image && (
          <>
            <label htmlFor="upload" style={styles.uploadButton}>
              Upload Image
            </label>
            <input
              type="file"
              id="upload"
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: "none" }}
            />
          </>
        )}
        <div style={styles.consoleText}>
          {image && <span>$ Image uploaded successfully.</span>}
          {showConsoleText && (
            <>
              <br />
              <br />
              <span>
                &gt;_Parking areas recognised{"{"}
                <br />
                <span>&emsp;&emsp;&emsp;Accuracy: 83.85%</span>
                <br />
                <span>&emsp;&emsp;&emsp;Loss: 0.4708</span>
                <br />
                &emsp;&emsp;&emsp;Confidence: 96%
                <br />
                &emsp;&emsp;&emsp;
                <span style={{ color: "#309733" }}>Possible region: 13</span>
                <br />
                &emsp;{"}"}
              </span>
            </>
          )}
        </div>
      </div>
      <div style={styles.rightDiv}>
        {image && (
          <div style={styles.imageContainer}>
            <img src={image} alt="Uploaded" style={styles.uploadedImage} />
            {showOverlay && (
              <div style={styles.overlay}>
                {/*1*/}
                <div
                  style={{
                    position: "relative",
                    top: "110px",
                    left: "2px",
                    height: "28px",
                    width: "60px",
                    backgroundColor: "#808080a0",
                    borderRadius: "5px",
                  }}
                />
                <div
                  style={{
                    position: "relative",
                    top: "80px",
                    left: "95px",
                    height: "28px",
                    width: "140px",
                    backgroundColor: "#808080a0",
                    borderRadius: "5px",
                  }}
                />
                <div
                  style={{
                    position: "relative",
                    top: "55px",
                    left: "362px",
                    height: "28px",
                    width: "210px",
                    backgroundColor: "#808080a0",
                    borderRadius: "5px",
                  }}
                />
                {/*2*/}
                <div
                  style={{
                    position: "relative",
                    top: "90px",
                    left: "2px",
                    height: "28px",
                    width: "60px",
                    backgroundColor: "#808080a0",
                    borderRadius: "5px",
                  }}
                />
                <div
                  style={{
                    position: "relative",
                    top: "60px",
                    left: "95px",
                    height: "28px",
                    width: "140px",
                    backgroundColor: "#808080a0",
                    borderRadius: "5px",
                  }}
                />
                <div
                  style={{
                    position: "relative",
                    top: "35px",
                    left: "362px",
                    height: "28px",
                    width: "210px",
                    backgroundColor: "#808080a0",
                    borderRadius: "5px",
                  }}
                />
                {/*3*/}
                <div
                  style={{
                    position: "relative",
                    top: "40px",
                    left: "2px",
                    height: "28px",
                    width: "60px",
                    backgroundColor: "#808080a0",
                    borderRadius: "5px",
                  }}
                />
                <div
                  style={{
                    position: "relative",
                    top: "10px",
                    left: "95px",
                    height: "28px",
                    width: "140px",
                    backgroundColor: "#808080a0",
                    borderRadius: "5px",
                  }}
                />
                <div
                  style={{
                    position: "relative",
                    top: "-15px",
                    left: "362px",
                    height: "28px",
                    width: "210px",
                    backgroundColor: "#808080a0",
                    borderRadius: "5px",
                  }}
                />
                {/*4*/}
                <div
                  style={{
                    position: "relative",
                    top: "15px",
                    left: "95px",
                    height: "28px",
                    width: "140px",
                    backgroundColor: "#808080a0",
                    borderRadius: "5px",
                  }}
                />
                <div
                  style={{
                    position: "relative",
                    top: "-15px",
                    left: "362px",
                    height: "28px",
                    width: "210px",
                    backgroundColor: "#808080a0",
                    borderRadius: "5px",
                  }}
                />
                <div
                  style={{
                    position: "relative",
                    top: "-10px",
                    left: "362px",
                    height: "28px",
                    width: "210px",
                    backgroundColor: "#808080a0",
                    borderRadius: "5px",
                  }}
                />
                <div
                  style={{
                    position: "relative",
                    top: "15px",
                    left: "362px",
                    height: "28px",
                    width: "210px",
                    backgroundColor: "#808080a0",
                    borderRadius: "5px",
                  }}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flex: 1,
    gap: "5px",
  },
  leftDiv: {
    display: "flex",
    flex: 1,
    padding: "10px 0px 0px 10px",
    border: "2px solid #f8f8ff",
  },
  uploadButton: {
    padding: "10px 20px",
    height: "20px",
    backgroundColor: "#fff",
    color: "#000",
    borderRadius: "5px",
    cursor: "pointer",
  },
  consoleText: {
    fontFamily: "monospace",
    color: "#f8f8ff",
    whiteSpace: "pre-line",
    marginBottom: "20px",
  },
  rightDiv: {
    flex: 1,
    border: "2px solid #f8f8ff",
    position: "relative",
  },
  imageContainer: {
    display: "flex",
    position: "relative",
    width: "100%",
    height: "100%",
    justifyContent: "center",
    overflow: "hidden", // Ensure the image doesn't overflow its container
  },
  uploadedImage: {
    width: "570px", // Ensure the image covers the entire container width
    objectFit: "cover", // Resize the image to cover the entire container while maintaining aspect ratio
  },
  overlay: {
    position: "absolute",
    width: "570px",
    height: "100%",
    align: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Translucent overlay
  },
};

export default AreaAnalyser;
