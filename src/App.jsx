import { useState, useEffect, useCallback } from "react";
import { toast, ToastContainer } from "react-toastify";
import { SpeedInsights } from '@vercel/speed-insights/react';

const App = () => {
  const [gradientCount, setGradientCount] = useState(12)
  const [gradientType, setGradientType] = useState("linear")
  const [gradientList, setGradientList] = useState([])

  const generateRandomHexColor = () => {
    const maxRgbValue = 255 * 255 * 255
    const randomValue = Math.floor(Math.random() * maxRgbValue)
    const hexColor = randomValue.toString(16).padStart(6, "0")
    return `#${hexColor}`
  }

  const generateGradient = useCallback(() => {
    const generatedGradient = []

    for (let i = 0; i < gradientCount; i++) {
      const startColor = generateRandomHexColor()
      const endColor = generateRandomHexColor()
      const angle = Math.floor(Math.random() * 360)

      if (gradientType === "linear") {
        generatedGradient.push({
          idx: crypto.randomUUID(),
          gradient: `linear-gradient(${angle}deg, ${startColor}, ${endColor})`,
          css: `background: linear-gradient(${angle}deg, ${startColor}, ${endColor})`
        })
      } else {
        generatedGradient.push({
          idx: crypto.randomUUID(),
          gradient: `radial-gradient(circle, ${startColor}, ${endColor})`,
          css: `background: radial-gradient(circle, ${startColor}, ${endColor})`
        })
      }
    }

    setGradientList(generatedGradient)
  }, [gradientCount, gradientType])

  const handleCopy = (cssCode) => {
    try {
      navigator.clipboard.writeText(cssCode)
      toast("Gradient Copied! 🥳", { position: "bottom-right" })
    } catch (error) {
      toast("Copy failed! 😔", { position: "bottom-right" })
      console.log(error.message)
    }
  }

  useEffect(() => {
    generateGradient()
  }, [generateGradient])

  return (
    <div className="min-h-dvh bg-slate-50 py-12 px-4 flex flex-col items-center">
      <div className="w-full max-w-4xl flex flex-col gap-5">
        <header className="flex items-center justify-between rounded-xl bg-white p-6 shadow-sm border border-slate-200">

          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
            🎨 Gradient Generator
          </h1>

          <div className="flex items-center gap-3">
            {/* Input Group */}
            <div className="flex flex-col">
              <input
                type="number"
                placeholder="12"
                min={1}
                className="w-20 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                value={gradientCount}
                onChange={(e) => setGradientCount(Number(e.target.value))}
              />
            </div>

            {/* Select Group */}
            <select
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              value={gradientType}
              onChange={(e) => setGradientType(e.target.value)}
            >
              <option value="linear">Linear</option>
              <option value="radial">Radial</option>
            </select>

            <button
              onClick={generateGradient}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Refresh
            </button>
          </div>

        </header>

        <div className="grid grid-cols-4 gap-4">
          {
            gradientList.map((val) => (
              <div
                key={val.idx}
                className="h-32 bg-red-400 rounded-xl relative"
                style={{ background: val.gradient }}
              >
                <button onClick={() => handleCopy(val.css)} className="bg-black text-white rounded-md px-2 py-0.5 font-bold absolute bottom-3 right-3">COPY</button>
              </div>
            ))
          }
        </div>
      </div>
      <ToastContainer />
      <SpeedInsights />
    </div>
  );
};

export default App;
