import React from "react";

const App = () => {
  return (
    <div className="min-h-dvh bg-slate-50 py-12 px-4 flex flex-col items-center">
      <header className="flex w-full max-w-4xl items-center justify-between rounded-xl bg-white p-6 shadow-sm border border-slate-200">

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
            />
          </div>

          {/* Select Group */}
          <select className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500">
            <option value="linear">Linear</option>
            <option value="radial">Radial</option>
          </select>
        </div>

      </header>
    </div>);
};

export default App;
