import React from "react";
import "./NotFound.css";
import { Link } from "react-router-dom";
const NotFound = () => {
  return (
    <div className="not-found">
      <p className="not-found__title">404</p>
      <p className="not-found__subtitle">Not Found</p>
      <p>The page you're looking for cannot be found, please go back home</p>
      <Link className="not-found__home-link" to="/">
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
