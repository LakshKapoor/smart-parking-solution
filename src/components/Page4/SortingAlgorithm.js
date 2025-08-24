import React, { useState, useEffect } from "react";
import { BsPlay, BsArrowRepeat } from "react-icons/bs";

// Function to generate random array of given size with elements of 6 different widths
const generateRandomArray = (size) => {
  const categorySizes = [30, 32, 24, 42, 36.5, 14];
  const borders = [
    "#FF0000",
    "#00FF00",
    "#0000FF",
    "#FFFF00",
    "#FF69B4",
    "#FFA500",
  ];
  const colors = [
    "#FF0000a0",
    "#00FF00a0",
    "#0000FFa0",
    "#FFFF00a0",
    "#FF69B4a0",
    "#FFA500a0",
  ];
  return Array.from({ length: size }, (_, index) => ({
    width: categorySizes[index % 6],
    color: colors[index % 6],
    border: borders[index % 6],
  }));
};

const SortingAlgorithm = () => {
  const [arraySize, setArraySize] = useState(40);
  const [array, setArray] = useState([]);
  const [column1, setColumn1] = useState([]);
  const [column2, setColumn2] = useState([]);

  // Generate initial random array on component mount
  useEffect(() => {
    const newArray = generateRandomArray(arraySize);
    const midIndex = Math.floor(newArray.length / 2);
    setColumn1(newArray.slice(0, midIndex));
    setColumn2(newArray.slice(midIndex));
    setArray(newArray);
  }, [arraySize]);

  // Function to start sorting algorithm
  const startSorting = () => {
    const sortedArray = quickSort([...array]);
    const midIndex = Math.floor(sortedArray.length / 2);
    setColumn1(sortedArray.slice(0, midIndex));
    setColumn2(sortedArray.slice(midIndex));
    setArray(sortedArray);
  };

  // Function to reset array and sorting algorithm
  const resetSorting = () => {
    const newArray = generateRandomArray(arraySize);
    const midIndex = Math.floor(newArray.length / 2);
    setColumn1(newArray.slice(0, midIndex));
    setColumn2(newArray.slice(midIndex));
    setArray(newArray);
  };

  // Quicksort algorithm implementation
  const quickSort = (arr) => {
    if (arr.length <= 1) return arr;
    const pivot = arr[arr.length - 1].width;
    const left = [];
    const right = [];
    for (let i = 0; i < arr.length - 1; i++) {
      if (arr[i].width < pivot) left.push(arr[i]);
      else right.push(arr[i]);
    }
    return [...quickSort(left), arr[arr.length - 1], ...quickSort(right)];
  };

  return (
    <div style={styles.container}>
      <div style={styles.controls}>
        <button onClick={startSorting}>
          <BsPlay />
        </button>
        <button onClick={resetSorting}>
          <BsArrowRepeat />
        </button>
      </div>
      <div style={styles.columnContainer}>
        <div style={styles.column}>
          {column1.map((item, index) => (
            <div
              key={index}
              style={{
                height: "35px",
                width: `${item.width}px`,
                backgroundColor: item.color,
                margin: "2px",
                border: `2px solid ${item.border}`,
              }}
            ></div>
          ))}
        </div>
        <div style={styles.column}>
          {column2.map((item, index) => (
            <div
              key={index}
              style={{
                height: "35px",
                width: `${item.width}px`,
                backgroundColor: item.color,
                margin: "2px",
                border: `2px solid ${item.border}`,
              }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flex: 1,
    alignItems: "center",
  },
  controls: {
    margin: "20px",
    marginBottom: "0px",
  },
  columnContainer: {
    display: "flex",
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  column: {
    display: "flex",
    flex: 1,
    flexDirection: "row",
    width: "68%",
    alignItems: "center",
    border: "1px solid white",
  },
};

export default SortingAlgorithm;
