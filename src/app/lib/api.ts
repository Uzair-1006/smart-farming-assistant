import axios from "axios";
import { SoilData, WeatherData, Recommendation } from "../types";

const BACKEND_URL = "https://your-backend.com"; // Replace with actual backend

export const fetchSoilData = async (region: string): Promise<SoilData> => {
  const res = await axios.get(`${BACKEND_URL}/soil?region=${region}`);
  return res.data;
};

export const fetchWeatherData = async (region: string): Promise<WeatherData> => {
  const res = await axios.get(`${BACKEND_URL}/weather?region=${region}`);
  return res.data;
};

// AI-based recommendation
export const fetchCropRecommendation = async (
  soil: SoilData,
  weather: WeatherData
): Promise<Recommendation[]> => {
  const res = await axios.post(`${BACKEND_URL}/recommend`, { soil, weather });
  return res.data;
};
