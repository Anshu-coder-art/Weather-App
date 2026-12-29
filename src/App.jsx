import "./App.css";
import Button from "@mui/material/Button";
import MainBody from "./MainBody";

function App() {
  let info = {
    city: "new Delhi",
    temp: 49.96,
    tempMin: 49.96,
    tempMax: 49.96,
    humidity: 87,
    feelsLike: 87,
    weather: "haze",
  };
  return (
    <>
      <div className="main">
        {/* <video autoPlay loop muted playsInline className="video-bg">
          <source src="/weather-bg.mp4" type="video/mp4" />
        </video> */}
        <MainBody></MainBody>
      </div>
    </>
  );
}

export default App;
