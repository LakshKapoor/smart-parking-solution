import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navigation = () => {
  const location = useLocation();

  const isActiveRoute = (route) => {
    return location.pathname === route
      ? { backgroundColor: "#f8f8ff", color: "#000" }
      : {};
  };

  return (
    <nav style={styles.navbar}>
      <div style={{ ...styles.navItem, ...isActiveRoute("/page1") }}>
        <Link
          to="/page1"
          style={{ ...styles.link, ...isActiveRoute("/page1") }}
        >
          image model
        </Link>
      </div>
      <div style={{ ...styles.navItem, ...isActiveRoute("/page2") }}>
        <Link
          to="/page2"
          style={{ ...styles.link, ...isActiveRoute("/page2") }}
        >
          estimation model
        </Link>
      </div>
      <div style={{ ...styles.navItem, ...isActiveRoute("/page3") }}>
        <Link
          to="/page3"
          style={{ ...styles.link, ...isActiveRoute("/page3") }}
        >
          area analyser
        </Link>
      </div>
      <div style={{ ...styles.navItem, ...isActiveRoute("/page4") }}>
        <Link
          to="/page4"
          style={{ ...styles.link, ...isActiveRoute("/page4") }}
        >
          sorting algorithm
        </Link>
      </div>
      {/* <div style={{ ...styles.navItem, ...isActiveRoute("/page5") }}>
        <Link
          to="/page5"
          style={{ ...styles.link, ...isActiveRoute("/page5") }}
        >
          reordering algorithm
        </Link>
      </div> */}
    </nav>
  );
};

const styles = {
  navbar: {
    backgroundColor: "#000",
    borderTop: "1px solid #f8f8ff",
    borderBottom: "1px solid #f8f8ff",
    display: "flex",
    overflowX: "scroll",
    scrollbarWidth: "none",
  },
  navItem: {
    backgroundColor: "grey",
    padding: "8px 10px",
    margin: "4px 5px",
    textWrap: "nowrap",
  },
  link: {
    textDecoration: "none",
    fontWeight: "400",
    color: "#f8f8ff",
  },
};

export default Navigation;
