import React from "react";
import { Box, Typography, CircularProgress } from "@mui/material";

const CommonLoader = ({ message = "Loading, please wait..." }) => {
  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        px: 2,
        background: "linear-gradient(135deg, #f9fafb 0%, #e5e7eb 100%)",
        backgroundImage:
          "radial-gradient(#d1d5db 1px, transparent 1px), radial-gradient(#e5e7eb 1px, transparent 1px)",
        backgroundSize: "20px 20px",
        backgroundPosition: "0 0,10px 10px",
      }}
    >
      {/* Modern Circular Loader */}
      <Box sx={{ display: "flex", gap: 1, mb: 3 }}>
        <Box className="dot" />
        <Box className="dot" sx={{ animationDelay: "0.2s" }} />
        <Box className="dot" sx={{ animationDelay: "0.4s" }} />
      </Box>

      <style>
        {`
    .dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background-color: #ea590c;
      animation: pulseDot 1.2s infinite ease-in-out;
    }
    @keyframes pulseDot {
      0%, 80%, 100% { transform: scale(0.8); opacity: 0.6; }
      40% { transform: scale(1.2); opacity: 1; }
    }
  `}
      </style>

      {/* Loader Text */}
      <Typography
        variant="h6"
        sx={{
          fontWeight: 600,
          color: "#333",
          fontSize: "18px",
        }}
      >
        {message}
      </Typography>

      {/* Glow Animation */}
      <style>
        {`
          @keyframes pulseGlow {
            0% { filter: drop-shadow(0 0 2px rgba(234,89,12,0.4)); }
            50% { filter: drop-shadow(0 0 10px rgba(234,89,12,0.8)); }
            100% { filter: drop-shadow(0 0 2px rgba(234,89,12,0.4)); }
          }
        `}
      </style>
    </Box>
  );
};

export default CommonLoader;
