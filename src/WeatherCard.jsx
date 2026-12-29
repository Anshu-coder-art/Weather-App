import { Box, Typography, Grid, Stack } from "@mui/material";
import WaterDropOutlinedIcon from "@mui/icons-material/WaterDropOutlined";
import ThermostatOutlinedIcon from "@mui/icons-material/ThermostatOutlined";
import DeviceThermostatOutlinedIcon from "@mui/icons-material/DeviceThermostatOutlined";
import WbCloudyOutlinedIcon from "@mui/icons-material/WbCloudyOutlined";

export default function Weather({ info }) {
  const cardStyle = {
    p: 2.5,
    borderRadius: 3,
    border: "1px solid #d5d5d5",
    background: "linear-gradient(145deg, #f5f5f5, #e5e5e5)",
    boxShadow: "4px 4px 12px #d0d0d0, -4px -4px 12px #ffffff",
    transition: "0.3s ease",
    "&:hover": {
      transform: "translateY(-3px)",
      boxShadow: "5px 7px 16px #c7c7c7",
    },
  };

  const iconStyle = {
    fontSize: 21,
    color: "#555",
  };

  const labelStyle = {
    fontSize: 13,
    color: "#777",
    fontWeight: 500,
    mt: 1,
  };

  const valueStyle = {
    fontSize: 20,
    fontWeight: 650,
    color: "#252525",
    mt: 0.5,
  };

  return (
    <Box
      sx={{
        maxWidth: 500,
        maxHeight: 550,
        mx: "auto",
        my: 4,
        p: 3,
        borderRadius: 4,
        color: "#222",
        background: "transparent",
        backgroundSize: "9px 9px",
        border: "1px solid #ddd",
        boxShadow: "0 10px 35px rgba(0,0,0,0.08)",
      }}
    >
      {/* City */}
      <Stack direction="row" alignItems="center" spacing={1}>
        <WbCloudyOutlinedIcon sx={{ fontSize: 25, color: "#555" }} />
        <Typography variant="h5" fontWeight={700}>
          {info.city}
        </Typography>
      </Stack>

      <Typography sx={{ color: "#777", mt: 1 }}>{info.weather}</Typography>

      {/* Main Temperature */}
      <Box sx={{ my: 4 }}>
        <Typography
          sx={{
            fontSize: { xs: 65, sm: 85 },
            fontWeight: 700,
            letterSpacing: "-5px",
            color: "#222",
            lineHeight: 1,
          }}
        >
          {Math.round(info.temp)}°
          <Typography component="span" sx={{ fontSize: 28, color: "#666" }}>
            C
          </Typography>
        </Typography>

        <Typography sx={{ color: "#777", mt: 1 }}>
          Feels like {Math.round(info.feelsLike)}°C
        </Typography>
      </Box>

      {/* Weather Parameters */}
      <Grid container spacing={2}>
        <Grid size={{ xs: 6 }}>
          <Box sx={cardStyle}>
            <ThermostatOutlinedIcon sx={iconStyle} />
            <Typography sx={labelStyle}>Minimum Temperature</Typography>
            <Typography sx={valueStyle}>{info.tempMin}°C</Typography>
          </Box>
        </Grid>

        <Grid size={{ xs: 6 }}>
          <Box sx={cardStyle}>
            <DeviceThermostatOutlinedIcon sx={iconStyle} />
            <Typography sx={labelStyle}>Maximum Temperature</Typography>
            <Typography sx={valueStyle}>{info.tempMax}°C</Typography>
          </Box>
        </Grid>

        <Grid size={{ xs: 6 }}>
          <Box sx={cardStyle}>
            <WaterDropOutlinedIcon sx={iconStyle} />
            <Typography sx={labelStyle}>Humidity</Typography>
            <Typography sx={valueStyle}>{info.humidity}%</Typography>
          </Box>
        </Grid>

        <Grid size={{ xs: 6 }}>
          <Box sx={cardStyle}>
            <ThermostatOutlinedIcon sx={iconStyle} />
            <Typography sx={labelStyle}>Feels Like</Typography>
            <Typography sx={valueStyle}>
              {Math.round(info.feelsLike)}°C
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
