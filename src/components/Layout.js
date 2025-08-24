// Layout.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { FaGear } from "react-icons/fa6";
import Navigation from "./Navigation";
import ImageUpload from "./Page1/ImageUpload";
import EstimationVisualization from "./Page2/EstimationVisualization";
import ParkingLayout from "./Page3/ParkingLayout";
import SortingAlgorithm from "./Page4/SortingAlgorithm";
import VehicleReordering from "./Page5/VehicleReordering";
import Console from "./Console";

const Layout = () => {
  return (
    <Router>
      <div style={styles.Main}>
        <div
          style={{
            flexDirection: "row",
            alignItems: "center",
            borderBottom: "1px solid #f8f8ff",
            marginLeft: "5px",
            width: "40%",
          }}
        >
          <FaGear style={styles.icon} />
          <span>console</span>
        </div>
        <Console />
        <div
          style={{
            flexDirection: "row",
            alignItems: "center",
            borderBottom: "1px solid #f8f8ff",
            marginLeft: "5px",
            width: "40%",
          }}
        >
          <FaGear style={styles.icon} />
          <span>console</span>
        </div>
        <div style={styles.content}>
          <Routes>
            <Route path="/page1" element={<ImageUpload />} />
            <Route path="/page2" element={<EstimationVisualization />} />
            <Route path="/page3" element={<ParkingLayout />} />
            <Route path="/page4" element={<SortingAlgorithm />} />
            <Route path="/page5" element={<VehicleReordering />} />
            {/* <Route path="*" element={<ImageUpload />} /> */}
          </Routes>
        </div>
        <Navigation />
      </div>
    </Router>
  );
};

const styles = {
  Main: {
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#000",
    color: "#f8f8ff",
    minHeight: "100vh",
  },
  icon: {
    color: "#f8f8ff",
    marginRight: "2px",
    marginLeft: "4px",
    fontSize: "12px",
  },
  content: {
    display: "flex",
    flex: 1,
    padding: "5px",
    margin: "4px",
    backgroundColor: "#000",
    color: "#f8f8ff",
    border: "2px solid #f8f8ff",
  },
};

export default Layout;
