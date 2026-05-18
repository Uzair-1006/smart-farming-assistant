"use client";

import { useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  CloudSun,
  FileText,
  Leaf,
  Loader2,
  MapPin,
  Menu,
  Sprout,
  Upload,
  X,
} from "lucide-react";

type ToolName = "Soil Health" | "Crop Recommendation" | "Weather Forecasting";

type WeatherData = {
  main?: {
    temp?: number;
    humidity?: number;
  };
  weather?: Array<{
    description?: string;
  }>;
  wind?: {
    speed?: number;
  };
  name?: string;
};

export default function Dashboard() {
  const [activeTool, setActiveTool] = useState<ToolName>("Soil Health");
  const [menuOpen, setMenuOpen] = useState(false);
  const [location, setLocation] = useState("");
  const [soilFile, setSoilFile] = useState<File | null>(null);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [aiSuggestion, setAiSuggestion] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<ToolName[]>([]);

  const tools: Array<{ name: ToolName; icon: typeof Leaf; detail: string }> = [
    { name: "Soil Health", icon: Leaf, detail: "Upload soil data and choose a city" },
    { name: "Crop Recommendation", icon: Sprout, detail: "AI ranks crop options" },
    { name: "Weather Forecasting", icon: CloudSun, detail: "Current local conditions" },
  ];

  const openWeatherKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSoilFile(file);
      setError("");
    }
  };

  const analyzeData = async () => {
    if (!location.trim()) {
      setError("Enter a city before running the MVP analysis.");
      return;
    }

    if (!openWeatherKey) {
      setError("Missing NEXT_PUBLIC_OPENWEATHER_API_KEY in .env.local.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      let soilText = "";
      if (soilFile) {
        soilText = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = () => reject(new Error("Could not read the uploaded soil file."));
          reader.readAsText(soilFile);
        });
      }

      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          location
        )}&appid=${openWeatherKey}&units=metric`
      );
      const weather = await weatherRes.json();

      if (!weatherRes.ok || weather.cod !== 200) {
        throw new Error(`City "${location}" was not found.`);
      }

      setWeatherData(weather);

      if (soilText) {
        const aiRes = await fetch("/api/ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            location,
            weather,
            soilText,
          }),
        });

        const aiData = await aiRes.json();

        if (!aiRes.ok) {
          throw new Error(aiData.error || "AI recommendation failed.");
        }

        setAiSuggestion(aiData.suggestion || "No suggestion available.");
      } else {
        setAiSuggestion(
          "Upload a CSV or JSON soil file to get AI crop recommendations. Weather data is ready."
        );
      }

      const updatedSteps = new Set<ToolName>(completedSteps);
      updatedSteps.add("Soil Health");
      if (soilText) updatedSteps.add("Crop Recommendation");
      updatedSteps.add("Weather Forecasting");
      setCompletedSteps([...updatedSteps]);
      setActiveTool(soilText ? "Crop Recommendation" : "Weather Forecasting");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const weatherCards = weatherData
    ? [
        { label: "Temperature", value: `${weatherData.main?.temp ?? "-"} C` },
        { label: "Condition", value: weatherData.weather?.[0]?.description ?? "-" },
        { label: "Humidity", value: `${weatherData.main?.humidity ?? "-"}%` },
        { label: "Wind", value: `${weatherData.wind?.speed ?? "-"} m/s` },
      ]
    : [];

  const renderContent = () => {
    switch (activeTool) {
      case "Soil Health":
        return (
          <section className="space-y-6">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[#8d7435]">
                Step 1
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-[#143321]">
                Soil and weather intake
              </h2>
              <p className="mt-3 max-w-2xl text-[#55705e]">
                Add a city and optional soil CSV/JSON. The MVP combines live weather with
                uploaded sensor data before asking the AI for crop choices.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-[1fr_1fr_auto]">
              <label className="block">
                <span className="mb-2 block text-sm font-black text-[#143321]">City</span>
                <div className="flex items-center gap-2 rounded-2xl border border-[#d7c9ac] bg-white px-4 py-3">
                  <MapPin className="h-5 w-5 text-[#1f6f43]" />
                  <input
                    type="text"
                    placeholder="Madanapalle"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-transparent font-semibold text-[#143321] outline-none placeholder:text-[#a29374]"
                  />
                </div>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-black text-[#143321]">Soil file</span>
                <div className="relative flex min-h-[52px] items-center gap-2 rounded-2xl border border-dashed border-[#b9aa8b] bg-white px-4 py-3">
                  <Upload className="h-5 w-5 text-[#1f6f43]" />
                  <span className="truncate text-sm font-semibold text-[#55705e]">
                    {soilFile ? soilFile.name : "Upload CSV or JSON"}
                  </span>
                  <input
                    type="file"
                    accept=".csv,.json"
                    onChange={handleFileUpload}
                    className="absolute inset-0 cursor-pointer opacity-0"
                  />
                </div>
              </label>

              <button
                onClick={analyzeData}
                disabled={loading}
                className="mt-7 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-[#143321] px-6 font-black text-white shadow-lg shadow-[#143321]/20 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70 md:mt-[30px]"
              >
                {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sprout className="h-5 w-5" />}
                {loading ? "Analyzing" : "Run analysis"}
              </button>
            </div>

            {error && (
              <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-800">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                <p className="font-semibold">{error}</p>
              </div>
            )}

            {weatherData && (
              <div className="grid gap-4 md:grid-cols-4">
                {weatherCards.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-[#e6dcc8] bg-[#faf7ed] p-4">
                    <p className="text-sm font-black text-[#8d7435]">{item.label}</p>
                    <p className="mt-2 text-xl font-black capitalize text-[#143321]">{item.value}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        );

      case "Crop Recommendation":
        return (
          <section className="space-y-6">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[#8d7435]">
                Step 2
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-[#143321]">
                AI crop recommendation
              </h2>
              <p className="mt-3 max-w-2xl text-[#55705e]">
                The model returns practical crop options with short reasons, designed for a
                quick farmer-facing demo.
              </p>
            </div>

            <div className="rounded-3xl border border-[#e6dcc8] bg-white p-6 shadow-sm">
              {aiSuggestion ? (
                <>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-[#e7f4df] text-[#1f6f43]">
                      <CheckCircle2 className="h-5 w-5" />
                    </span>
                    <h3 className="text-xl font-black text-[#143321]">Recommendation output</h3>
                  </div>
                  <pre className="whitespace-pre-wrap rounded-2xl bg-[#f7f3e8] p-5 font-sans leading-8 text-[#31523d]">
                    {aiSuggestion}
                  </pre>
                </>
              ) : (
                <p className="text-[#55705e]">Run the soil health step with a file first.</p>
              )}
            </div>
          </section>
        );

      case "Weather Forecasting":
        return (
          <section className="space-y-6">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[#8d7435]">
                Step 3
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-[#143321]">
                Weather snapshot
              </h2>
              <p className="mt-3 max-w-2xl text-[#55705e]">
                Current city conditions are used as context for the crop guidance.
              </p>
            </div>

            {weatherData ? (
              <div className="grid gap-4 md:grid-cols-4">
                {weatherCards.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-[#dce8d7] bg-[#f0f8ed] p-5">
                    <p className="text-sm font-black text-[#1f6f43]">{item.label}</p>
                    <p className="mt-2 text-2xl font-black capitalize text-[#143321]">{item.value}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[#55705e]">Run soil health analysis first to fetch weather.</p>
            )}
          </section>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f3e8] text-[#143321]">
      <div className="md:hidden flex items-center justify-between border-b border-[#d9cfb7] bg-[#143321] p-4 text-white">
        <h1 className="text-xl font-black">Smart Farming</h1>
        <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <div className="mx-auto flex max-w-7xl gap-5 px-4 py-5 md:min-h-screen md:px-6">
        <aside className="hidden w-80 shrink-0 flex-col rounded-[2rem] bg-[#143321] p-5 text-white md:flex">
          <a href="/" className="mb-4 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#f3c548] text-[#143321]">
              <Leaf className="h-6 w-6" />
            </span>
            <span>
              <span className="block text-xl font-black">Smart Farming</span>
              <span className="text-sm font-semibold text-[#d9cfb7]">Makathon MVP</span>
            </span>
          </a>

          <a
            href="/mvp"
            className="mb-6 inline-flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3 text-sm font-black text-[#efe8d5] transition hover:bg-white/15"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to MVP story
          </a>

          <nav className="space-y-3">
            {tools.map((tool, index) => {
              const prevTool = tools[index - 1]?.name;
              const disabled = Boolean(prevTool && !completedSteps.includes(prevTool));
              return (
                <button
                  key={tool.name}
                  onClick={() => !disabled && setActiveTool(tool.name)}
                  disabled={disabled}
                  className={`flex w-full items-center gap-3 rounded-2xl p-4 text-left transition ${
                    activeTool === tool.name
                      ? "bg-[#f3c548] text-[#143321]"
                      : disabled
                        ? "bg-white/5 text-white/40"
                        : "bg-white/10 text-white hover:bg-white/15"
                  }`}
                >
                  <tool.icon className="h-5 w-5 shrink-0" />
                  <span>
                    <span className="block font-black">{tool.name}</span>
                    <span className="text-xs font-semibold opacity-75">{tool.detail}</span>
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="mt-auto rounded-3xl bg-white/10 p-4">
            <FileText className="mb-3 h-5 w-5 text-[#f3c548]" />
            <p className="font-black">Demo note</p>
            <p className="mt-2 text-sm leading-6 text-[#efe8d5]">
              Use the included mock CSV to show the end-to-end crop recommendation flow.
            </p>
          </div>

          <div className="mt-4 rounded-3xl border border-white/15 bg-[#d94f2b] p-4">
            <p className="font-black">Future-ready angle</p>
            <p className="mt-2 text-sm leading-6 text-white/90">
              This exact workflow can become offline-first with cached profiles, satellite risk
              layers, and village expert escalation.
            </p>
          </div>
        </aside>

        {menuOpen && (
          <div className="fixed inset-0 z-50 bg-[#143321] p-6 text-white md:hidden">
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute right-4 top-4"
              aria-label="Close navigation"
            >
              <X />
            </button>
            <div className="mt-12 space-y-3">
              {tools.map((tool, index) => {
                const prevTool = tools[index - 1]?.name;
                const disabled = Boolean(prevTool && !completedSteps.includes(prevTool));
                return (
                  <button
                    key={tool.name}
                    onClick={() => {
                      if (!disabled) {
                        setActiveTool(tool.name);
                        setMenuOpen(false);
                      }
                    }}
                    disabled={disabled}
                    className="flex w-full items-center gap-3 rounded-2xl bg-white/10 p-4 text-left font-black disabled:opacity-40"
                  >
                    <tool.icon className="h-5 w-5" />
                    {tool.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <main className="min-w-0 flex-1 rounded-[2rem] border border-[#e1d4bd] bg-white p-5 shadow-xl shadow-[#143321]/10 md:p-8">
          <div className="mb-8 border-b border-[#eadfc9] pb-6">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#d94f2b]">
              Live field console
            </p>
            <h1 className="mt-2 text-4xl font-black tracking-tight text-[#143321]">
              Run soil, weather, and AI in one farmer-facing workflow.
            </h1>
          </div>
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
