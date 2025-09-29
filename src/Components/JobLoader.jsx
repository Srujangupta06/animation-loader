import React, { useEffect, useState } from "react";
import { Box, Typography, Button, Stack } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import WorkIcon from "@mui/icons-material/Work"; // briefcase icon
import ReplayIcon from "@mui/icons-material/Replay";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const JobLoader = () => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 10000); // after 10s
    const t2 = setTimeout(() => setStage(2), 30000); // after 30s
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const handleRetry = () => {
    window.location.reload();
  };

  const handleBackHome = () => {
    window.location.href = "/"; // navigate to home page
  };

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
        background: "linear-gradient(135deg, #f9fafb 0%, #e5e7eb 100%)", // subtle gradient
        backgroundImage:
          "radial-gradient(#d1d5db 1px, transparent 1px), radial-gradient(#e5e7eb 1px, transparent 1px)",
        backgroundSize: "20px 20px",
        backgroundPosition: "0 0,10px 10px", // staggered dots
      }}
    >
      {/* Animated Magnifying Glass + Briefcase */}
      {stage !== 2 && (
        <Box
          sx={{
            position: "relative",
            width: 160,
            height: 160,
            mb: 4,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Briefcase at center */}
          <WorkIcon
            sx={{
              fontSize: "80px",
              color: "#666",
            }}
          />
          {/* Magnifier smoothly floating around */}
          <SearchIcon
            sx={{
              position: "absolute",
              fontSize: 72,
              color: "#ea590c",
              animation: "searchFloat 3.5s infinite ease-in-out",
            }}
          />
        </Box>
      )}

      {/* Loader Text */}
      {stage < 2 ? (
        <>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              color: "#222",
              fontSize: "20px",
              mb: 1,
            }}
          >
            {stage === 0
              ? "Searching for jobs"
              : "Still searching... this is taking longer than usual"}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: "16px",
              color: "gray",
              maxWidth: 360,
            }}
          >
            {stage === 0
              ? "We are finding the best opportunities for you..."
              : "Almost there, thanks for waiting..."}
          </Typography>
        </>
      ) : (
        <>
          <Typography
            sx={{
              fontFamily: "satisfy",
              fontSize: "88px",
              color: "#e53935",
            }}
          >
            Oops!
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 400,
              color: "#374151",
              fontSize: "20px",
              mb: 3,
            }}
          >
            This is taking longer than expected. <br />
            Would you like to try again?
          </Typography>

          <Stack spacing={2} direction="column" alignItems="center">
            {/* Retry Button */}
            <Button
              endIcon={<ReplayIcon sx={{ fontSize: 22 }} />}
              variant="contained"
              color="warning"
              onClick={handleRetry}
              disableElevation
              sx={{
                textTransform: "none",
                fontWeight: 600,
                px: 3,
                py: 1.2,
                borderRadius: "12px",
                fontSize: "16px",
                animation: "popIn 0.4s ease",
                "&:hover": {
                  bgcolor: "#d97706",
                },
                "& .MuiButton-endIcon": {
                  transition: "transform 0.3s ease",
                },
                "&:hover .MuiButton-endIcon": {
                  transform: "rotate(180deg)",
                },
              }}
            >
              Retry
            </Button>

            {/* Back to Home Button */}
            <Button
              startIcon={<ArrowBackIcon />}
              variant="text"
              onClick={handleBackHome}
              sx={{
                textTransform: "none",
                fontWeight: 500,
                color: "#374151",
                "&:hover": { color: "#111827" },
              }}
            >
              Back to Home
            </Button>
          </Stack>

          {/* Pop animation */}
          <style>
            {`
              @keyframes popIn {
                0% { transform: scale(0.8); opacity: 0; }
                100% { transform: scale(1); opacity: 1; }
              }
            `}
          </style>
        </>
      )}

      {/* CSS Animations */}
      <style>
        {`
          @keyframes searchFloat {
            0%   { transform: translate(0, 0) rotate(0deg); }
            25%  { transform: translate(-20px, -15px) rotate(-6deg); }
            50%  { transform: translate(20px, -12px) rotate(6deg); }
            75%  { transform: translate(-16px, 14px) rotate(-4deg); }
            100% { transform: translate(0, 0) rotate(0deg); }
          }
        `}
      </style>
    </Box>
  );
};

export default JobLoader;
