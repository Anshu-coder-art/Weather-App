import "./Navbar.css";
import { useState } from "react";
import { TextField, IconButton, Box } from "@mui/material";
import Button from "@mui/material/Button";
import SearchIcon from "@mui/icons-material/Search";

export default function Navbar({ updateInfo }) {
  const [city, setCity] = useState("");
  const [open, setOpen] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL;
  const API_KEY = import.meta.env.VITE_API_KEY;

  const getWeatherInfo = async () => {
    const res = await fetch(
      `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`,
    );

    const resJSON = await res.json();

    if (!res.ok) {
      throw new Error(resJSON.message || "City not found");
    }

    return {
      city: resJSON.name,
      temp: resJSON.main.temp,
      tempMin: resJSON.main.temp_min,
      tempMax: resJSON.main.temp_max,
      humidity: resJSON.main.humidity,
      feelsLike: resJSON.main.feels_like,
      weather: resJSON.weather[0].description,
    };
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const newInfo = await getWeatherInfo();
      updateInfo(newInfo);
      setCity("");
      setOpen(false);
    } catch (err) {
      updateInfo({ error: true });
    }
  };

  return (
    <nav className="navbar">
      <div className="first">Weather App</div>

      <div className="second">
        <Box className="search-wrapper">
          <Box className={`search-container ${open ? "show" : ""}`}>
            <form onSubmit={handleSubmit}>
              <TextField
                required
                size="small"
                value={city}
                placeholder="Search city..."
                onChange={(e) => setCity(e.target.value)}
                autoFocus={open}
              />

              <Button className="btn" variant="contained" type="submit">
                Search
              </Button>
            </form>
          </Box>

          <IconButton
            aria-label="Toggle city search"
            onClick={() => setOpen(!open)}
          >
            <SearchIcon />
          </IconButton>
        </Box>
      </div>
    </nav>
  );
}
