import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import WeatherCard from "./WeatherCard";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import Slide from "@mui/material/Slide";

export default function MainBody() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [severity, setSeverity] = useState("success");
  const API_URL = import.meta.env.VITE_API_URL;
  const API_KEY = import.meta.env.VITE_API_KEY;

  const [weatherInfo, setWeatherinfo] = useState(null);

  let InitInfo = async () => {
    const city = "New Delhi";

    let res = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);

    let resJSON = await res.json();

    let result = {
      city: city,
      temp: resJSON.main.temp,
      tempMin: resJSON.main.temp_min,
      tempMax: resJSON.main.temp_max,
      humidity: resJSON.main.humidity,
      feelsLike: resJSON.main.feels_like,
      weather: resJSON.weather[0].description,
    };

    return result;
  };

  useEffect(() => {
    InitInfo().then((result) => {
      setWeatherinfo(result);
    });
  }, []);

  let updateInfo = (result) => {
    if (!result.error) {
      setWeatherinfo(result);
      setSeverity("success");
      setMessage("Weather updated successfully!");
      setOpen(true);
    } else {
      setSeverity("error");
      setMessage("City not found! Please enter a valid city.");
      setOpen(true);
    }
  };

  return (
    <>
      <Navbar updateInfo={updateInfo} />
      <div>
        <Snackbar
          open={open}
          autoHideDuration={3000}
          onClose={() => setOpen(false)}
          anchorOrigin={{
            vertical: "top",
            horizontal: "center",
          }}
          slots={{
            transition: Slide,
          }}
          slotProps={{
            transition: {
              direction: "down",
            },
          }}
        >
          <Alert severity={severity} variant="filled">
            {message}
          </Alert>
        </Snackbar>
      </div>
      {weatherInfo && <WeatherCard info={weatherInfo} />}
    </>
  );
}
