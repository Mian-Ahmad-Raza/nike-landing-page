
import { useState, useEffect } from "react";

const Button = ({
  label = "Subscribe",
  iconURL,
  backgroundColor,
  textColor,
  borderColor,
  fullWidth,
}) => {
  const [isCountdownActive, setIsCountdownActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(2 * 24 * 60 * 60); // 2 days in seconds

  useEffect(() => {
    if (!isCountdownActive || timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isCountdownActive, timeLeft]);

  const formatTime = (seconds) => {
    const days = Math.floor(seconds / (24 * 60 * 60));
    const hours = Math.floor((seconds % (24 * 60 * 60)) / (60 * 60));
    const minutes = Math.floor((seconds % (60 * 60)) / 60);
    const secs = seconds % 60;
    return `${days}d ${hours}h ${minutes}m ${secs}s`;
  };

  const handleClick = () => {
    if (isCountdownActive) {
      // Reset button to default state
      setIsCountdownActive(false);
      setTimeLeft(2 * 24 * 60 * 60); // Reset to 2 days
    } else {
      // Activate countdown
      setIsCountdownActive(true);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`flex justify-center items-center gap-2 px-7 py-4 border font-montserrat text-lg leading-none
      ${
        backgroundColor
          ? `${backgroundColor} ${textColor} ${borderColor}`
          : "bg-coral-red text-white border-coral-red"
      } rounded-full ${fullWidth && "w-full"} 
      transform transition-transform duration-300 hover:scale-105`}
    >
      {/* Show Countdown if Active, Else Label */}
      {isCountdownActive ? (
        <span className="text-center text-white">
          New articles arrive in{" "}
          <span className="font-bold">{formatTime(timeLeft)}</span>
        </span>
      ) : (
        <>
          {label}
          {iconURL && (
            <img
              src={iconURL}
              alt="arrow right icon"
              className="ml-2 rounded-full bg-white w-5 h-5"
            />
          )}
        </>
      )}
    </button>
  );
};

export default Button;
