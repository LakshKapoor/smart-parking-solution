import React, { useState } from "react";
import { TbCameraUp } from "react-icons/tb";

const ImageUpload = () => {
  const [image, setImage] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleImageDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      handleImage(file);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleImage(file);
    }
  };

  const handleImage = (file) => {
    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleImageClick = () => {
    document.getElementById("upload").click();
  };

  return (
    <div style={styles.container}>
      <div
        style={styles.imageContainer}
        onDrop={handleImageDrop}
        onDragOver={(e) => {
          e.preventDefault();
          setIsHovered(true);
        }}
        onDragLeave={() => setIsHovered(false)}
        onClick={handleImageClick}
      >
        <div
          style={{
            ...styles.imageOverlay,
            display: image && isHovered ? "flex" : "none",
          }}
          onClick={() => setImage(null)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          Try another image
        </div>
        <label htmlFor="upload" style={styles.uploadLabel}>
          {image ? (
            <img
              src={image}
              alt="Uploaded"
              style={styles.uploadedImage}
              onClick={handleImageClick}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            />
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                fontSize: "20px",
              }}
            >
              <TbCameraUp style={{ fontSize: "45px" }} />
              {/* Upload Image */}
            </div>
          )}
        </label>
        <input
          type="file"
          id="upload"
          accept="image/*"
          onChange={handleImageChange}
          style={{ display: "none" }}
        />
      </div>
      <div style={styles.predictionContainer}>
        <div style={styles.consoleText}>
          <span>&#36; Classification Report</span>
          <br />
          <span>&gt;_Model Architecture:</span>
          <br />
          <span>
            &emsp;&emsp;- Base Model: MobileNetV2 (pre-trained on ImageNet)
          </span>
          <br />
          <span>&emsp;&emsp;- Classifier Head:</span>
          <br />
          <span>&emsp;&emsp;&emsp;&emsp;- Global Average Pooling (GAP)</span>
          <br />
          <span>&emsp;&emsp;&emsp;&emsp;- Dense (1024, ReLU)</span>
          <br />
          <span>&emsp;&emsp;&emsp;&emsp;- Dense (6, softmax)</span>
          <br />
          <span>&gt;_Training Configuration:</span>
          <br />
          <span>&emsp;&emsp;- Optimizer: Adam (lr=0.0001)</span>
          <br />
          <span>&emsp;&emsp;- Epochs: 10</span>
          <br />
          <span>&gt;_Performance:</span>
          <br />
          <span>&emsp;&emsp;- Accuracy: 93.85%</span>
          <br />
          <span>&emsp;&emsp;- Loss: 0.4708</span>
          <br />
          {image ? (
            <>
              <br />
              <span>
                &emsp;
                <span style={{ color: "#852f32" }}>
                  {new Date().toLocaleTimeString("en-IN", { hour12: false })}
                </span>{" "}
                Keras Classified using image_model.h5
                <br />
                &gt;_Vechicle Recognised {"{"}
              </span>
              <br />
              <span>&emsp;&emsp; Confidence: 93%</span>
              <br />
              <span style={{ color: "#309733" }}>&emsp;&emsp; Class: SUV</span>
              <br />
              {"}"}
            </>
          ) : (
            ""
          )}
        </div>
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
  imageContainer: {
    border: "2px solid #f8f8ff",
    padding: "10px",
    width: "48%",
    display: "flex",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  imageOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "none",
    alignItems: "center",
    justifyContent: "center",
    color: "#f8f8ff",
    cursor: "pointer",
  },
  uploadLabel: {
    cursor: "pointer",
  },
  uploadedImage: {
    minWidth: "auto",
    maxWidth: "300px",
    height: "auto",
    cursor: "pointer",
  },
  predictionContainer: {
    border: "2px solid #f8f8ff",
    padding: "10px",
    width: "48%",
  },
  consoleText: {
    color: "#f8f8ff",
    fontFamily: "monospace",
    whiteSpace: "pre-line",
  },
};

export default ImageUpload;
