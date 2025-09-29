import React, { useEffect, useState } from "react";
import { Box, Typography, Button, CircularProgress, Fade } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import WorkIcon from "@mui/icons-material/Work";
import RefreshIcon from "@mui/icons-material/Refresh";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

const JobLoader2 = () => {
  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (stage === 0 && prev < 50) return prev + 1;
        if (stage === 1 && prev < 80) return prev + 0.5;
        return prev;
      });
    }, 100);

    const t1 = setTimeout(() => setStage(1), 10000);
    const t2 = setTimeout(() => {
      setStage(2);
      setProgress(100);
    }, 20000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearInterval(progressInterval);
    };
  }, [stage]);

  const handleRetry = () => {
    window.location.reload();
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
        background: "linear-gradient(135deg, #f5f7fa 0%, #e4edf5 100%)",
        px: 2,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated Background Elements */}
      <Box
        sx={{
          position: "absolute",
          top: -100,
          right: -100,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "linear-gradient(45deg, #e3f2fd, transparent)",
          opacity: 0.6,
          animation: "float 8s infinite ease-in-out",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: -50,
          left: -50,
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: "linear-gradient(45deg, #fff3e0, transparent)",
          opacity: 0.6,
          animation: "float 12s infinite ease-in-out reverse",
        }}
      />

      {/* Main Content */}
      <Fade in timeout={800}>
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            maxWidth: 500,
            width: "100%",
          }}
        >
          {/* Progress Bar */}
          <Box
            sx={{
              width: "100%",
              height: 6,
              backgroundColor: "rgba(0,0,0,0.1)",
              borderRadius: 3,
              mb: 4,
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                width: `${progress}%`,
                height: "100%",
                background: "linear-gradient(90deg, #2196f3, #21cbf3)",
                borderRadius: 3,
                transition: "width 0.3s ease",
                boxShadow: "0 0 10px rgba(33, 150, 243, 0.3)",
              }}
            />
          </Box>

          {/* Animated Icons */}
          {stage !== 2 ? (
            <Box
              sx={{
                position: "relative",
                width: 180,
                height: 180,
                mb: 4,
                mx: "auto",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* Briefcase with pulse animation */}
              <Box
                sx={{
                  position: "relative",
                  animation: "pulse 2s infinite ease-in-out",
                }}
              >
                <WorkIcon
                  sx={{
                    fontSize: 80,
                    color: "#2196f3",
                    filter: "drop-shadow(0 4px 8px rgba(33, 150, 243, 0.3))",
                  }}
                />
                {/* Loading dots */}
                <Box
                  sx={{
                    position: "absolute",
                    bottom: -30,
                    left: "50%",
                    transform: "translateX(-50%)",
                    display: "flex",
                    gap: 0.5,
                  }}
                >
                  {[0, 1, 2].map((dot) => (
                    <Box
                      key={dot}
                      sx={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        backgroundColor: "#2196f3",
                        animation: `bounce 1.4s infinite ease-in-out ${dot * 0.16}s`,
                      }}
                    />
                  ))}
                </Box>
              </Box>

              {/* Magnifying Glass */}
              <SearchIcon
                sx={{
                  position: "absolute",
                  fontSize: 90,
                  color: "#ff9800",
                  animation: "searchOrbit 4s infinite ease-in-out",
                  filter: "drop-shadow(0 4px 8px rgba(255, 152, 0, 0.3))",
                }}
              />

              {/* Circular Progress */}
              <CircularProgress
                size={120}
                thickness={2}
                sx={{
                  position: "absolute",
                  color: "rgba(33, 150, 243, 0.2)",
                  animation: "rotate 3s infinite linear",
                }}
              />
            </Box>
          ) : (
            <Fade in timeout={500}>
              <Box
                sx={{
                  mb: 4,
                  animation: "bounceIn 0.6s ease-out",
                }}
              >
                <ErrorOutlineIcon
                  sx={{
                    fontSize: 100,
                    color: "#ff6b6b",
                    mb: 2,
                    filter: "drop-shadow(0 4px 8px rgba(255, 107, 107, 0.3))",
                  }}
                />
              </Box>
            </Fade>
          )}

          {/* Content Text */}
          <Fade in timeout={600} key={stage}>
            <Box>
              {stage < 2 ? (
                <>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 700,
                      color: "#2c3e50",
                      mb: 2,
                      background: "linear-gradient(45deg, #2c3e50, #3498db)",
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                    }}
                  >
                    {stage === 0
                      ? "Finding Your Dream Job"
                      : "Deep Search in Progress"}
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 400,
                      color: "#7f8c8d",
                      mb: 3,
                      lineHeight: 1.6,
                    }}
                  >
                    {stage === 0
                      ? "Scanning thousands of opportunities across multiple platforms..."
                      : "Checking company reviews, salary data, and culture fit..."}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#95a5a6",
                      fontStyle: "italic",
                    }}
                  >
                    {stage === 0
                      ? "This usually takes 10-15 seconds..."
                      : "Almost there! We're gathering detailed insights..."}
                  </Typography>
                </>
              ) : (
                <>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 700,
                      color: "#e74c3c",
                      mb: 2,
                    }}
                  >
                    Taking Longer Than Expected
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 400,
                      color: "#7f8c8d",
                      mb: 1,
                    }}
                  >
                    This might be due to high server load or network issues
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#95a5a6",
                      mb: 4,
                    }}
                  >
                    Don't worry, you can try refreshing the search
                  </Typography>
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<RefreshIcon />}
                    onClick={handleRetry}
                    sx={{
                      background: "linear-gradient(45deg, #ff6b6b, #ff8e53)",
                      borderRadius: 3,
                      px: 4,
                      py: 1.5,
                      fontSize: "1.1rem",
                      fontWeight: 600,
                      boxShadow: "0 4px 15px rgba(255, 107, 107, 0.3)",
                      "&:hover": {
                        boxShadow: "0 6px 20px rgba(255, 107, 107, 0.4)",
                        transform: "translateY(-2px)",
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    Refresh Search
                  </Button>
                </>
              )}
            </Box>
          </Fade>
        </Box>
      </Fade>

      {/* Enhanced CSS Animations */}
      <style>
        {`
          @keyframes searchOrbit {
            0% {
              transform: translate(0, 0) rotate(0deg) scale(1);
              opacity: 0.8;
            }
            25% {
              transform: translate(40px, -30px) rotate(-15deg) scale(1.1);
              opacity: 1;
            }
            50% {
              transform: translate(20px, 40px) rotate(15deg) scale(1);
              opacity: 0.8;
            }
            75% {
              transform: translate(-40px, 20px) rotate(-10deg) scale(1.1);
              opacity: 1;
            }
            100% {
              transform: translate(0, 0) rotate(0deg) scale(1);
              opacity: 0.8;
            }
          }

          @keyframes pulse {
            0% {
              transform: scale(1);
              opacity: 1;
            }
            50% {
              transform: scale(1.05);
              opacity: 0.9;
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }

          @keyframes bounce {
            0%, 80%, 100% {
              transform: scale(0);
            }
            40% {
              transform: scale(1);
            }
          }

          @keyframes rotate {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }

          @keyframes float {
            0%, 100% {
              transform: translateY(0px) rotate(0deg);
            }
            50% {
              transform: translateY(-20px) rotate(180deg);
            }
          }

          @keyframes bounceIn {
            0% {
              transform: scale(0.3);
              opacity: 0;
            }
            50% {
              transform: scale(1.05);
              opacity: 1;
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }
        `}
      </style>
    </Box>
  );
};

export default JobLoader2;