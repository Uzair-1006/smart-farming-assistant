export interface SoilData {
  ph: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  rainfall: number;
  region: string;
}

export interface Recommendation {
  crop: string;
  confidence: number;
  advice: string;
  expectedYield?: string; // optional
}
