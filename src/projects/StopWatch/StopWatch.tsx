import "./StopWatch.css";
import { RotateCcw } from "lucide-react";
import { Stack } from "@mui/material";
import { Button } from "@mui/material";
import { Play } from "lucide-react";
import { Pause } from "lucide-react";
import { useState } from "react";

const StopWatch = () => {
  const [time, setTime] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [intervalId, setIntervalId] = useState<number | null>(null);

  const handleToggle = () => {
    if (isRunning) {
      if (intervalId) {
        clearInterval(intervalId);
      }
      setIsRunning(false);
    } else {
      const id = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);

      setIntervalId(id);
      setIsRunning(true);
    }
  };

  const handleReset = () => {
    if (intervalId) {
      clearInterval(intervalId);
    }
    setTime(0);
    setIsRunning(false);
  };

  const formatTime = (time: number) => {
    const minut = `0${Math.floor((time / 60000) % 60)}`.slice(-2);
    const secound = `0${Math.floor((time / 1000) % 60)}`.slice(-2);
    const milliSecound = `0${Math.floor(time / 10)}`.slice(-2);
    return `${minut}:${secound}:${milliSecound}`;
  };
  return (
    <>
      <div className="app">
        <div className="container">
          <div className="total-card">
            <div className="reset-icon" onClick={handleReset}>
              {" "}
              <RotateCcw />
            </div>

            <div className="card-text">
              <h3 className="total-heading">{formatTime(time)}</h3>
            </div>
            <form>
              <div className="button">
                <Stack className="center-button" direction="row" spacing={2}>
                  {/* buttons will go here */}
                  <Button
                    onClick={handleToggle}
                    variant="contained"
                    className="btn-one"
                  >
                    {isRunning ? <Pause /> : <Play />}
                  </Button>
                </Stack>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default StopWatch;
