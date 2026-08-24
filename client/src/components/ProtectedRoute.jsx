import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/api";

const ProtectedRoute = ({ children }) => {
  return children;
};

export default ProtectedRoute;
