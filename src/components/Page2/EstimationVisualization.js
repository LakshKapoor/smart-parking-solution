import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { IoIosClose } from "react-icons/io";

// Register Chart.js components
ChartJS.register(
  LinearScale,
  CategoryScale,
  Title,
  Tooltip,
  Legend,
  PointElement,
  LineElement
);

const EstimationVisualiser = () => {
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Vehicle Count Estimation",
      },
    },
    scales: {
      y: {
        suggestedMin: 0, // Minimum value for the y-axis
        suggestedMax: 900, // Maximum value for the y-axis
      },
    },
  };

  const labels = ["Bike", "Bus", "Car", "SUV", "Truck", "Mini Truck"];

  const data = {
    labels,
    datasets: [
      {
        label: "Vehicle Count",
        data: labels.map(() => {
          const minCount = 200; // Minimum vehicle count
          const maxCount = 500; // Maximum vehicle count
          return (
            Math.floor(Math.random() * (maxCount - minCount + 1)) + minCount
          );
        }),
        borderColor: "rgb(75, 192, 192)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
      },
    ],
  };

  return (
    <div style={styles.container}>
      <div style={styles.leftDiv}>
        <div style={styles.file}>
          knowledge_base.csv
          <IoIosClose
            style={{
              fontSize: "20px",
              paddingTop: "4px",
            }}
          />
        </div>
        <div style={styles.consoleText}>
          <span>&#36; Sample Prediction:</span>
          <br />
          <span>&gt;_ Vehicle count prediction generated.</span>
        </div>
      </div>
      <div style={styles.rightDiv}>
        <Line options={options} data={data} />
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
    flex: 2 / 5,
    flexDirection: "column",
    alignItems: "flex-start",
    padding: "20px",
    border: "2px solid #f8f8ff",
  },
  file: {
    display: "flex",
    padding: "6px",
    alignItems: "center",
    gap: "10px",
    backgroundColor: "rgba(255, 255, 255, 0.5)",
    cursor: "pointer",
    marginBottom: "10px",
  },
  consoleText: {
    fontFamily: "monospace",
    color: "#f8f8ff",
    whiteSpace: "pre-line",
    marginBottom: "20px",
  },
  predictButton: {
    padding: "10px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  rightDiv: {
    flex: 3 / 5,
    padding: "0px",
    border: "2px solid #f8f8ff",
    backgroundColor: "#fff",
  },
};

export default EstimationVisualiser;
