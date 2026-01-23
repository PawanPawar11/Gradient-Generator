import React, { useState } from "react";

const App = () => {
  const [gradientCount, setGradientCount] = useState(12)
  const [gradientType, setGradientType] = useState("linear")

  return (
    <div className="min-h-dvh bg-slate-50 py-12 px-4 flex flex-col items-center">
      <div className="w-full max-w-4xl flex flex-col gap-5">
        <header className="flex items-center justify-between rounded-xl bg-white p-6 shadow-sm border border-slate-200">

          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
            Gradient Generator
          </h1>

          <div className="flex items-center gap-3">
            {/* Input Group */}
            <div className="flex flex-col">
              <input
                type="number"
                placeholder="12"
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
          </div>

        </header>

        <div className="grid grid-cols-4 gap-4">
          <div className="h-32 bg-red-400 rounded-xl relative">
            <button className="bg-black text-white rounded-md px-2 py-0.5 font-bold absolute bottom-3 right-3">COPY</button>
          </div>
          <div className="h-32 bg-red-400 rounded-xl relative">
            <button className="bg-black text-white rounded-md px-2 py-0.5 font-bold absolute bottom-3 right-3">COPY</button>
          </div>
          <div className="h-32 bg-red-400 rounded-xl relative">
            <button className="bg-black text-white rounded-md px-2 py-0.5 font-bold absolute bottom-3 right-3">COPY</button>
          </div>
          <div className="h-32 bg-red-400 rounded-xl relative">
            <button className="bg-black text-white rounded-md px-2 py-0.5 font-bold absolute bottom-3 right-3">COPY</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
