import { useState, useEffect } from "react";
import yarnData from "../data/yarns.json";

export const YarnSelector = () => {
  // Load saved values from window.globalCosts or localStorage
  const saved = JSON.parse(localStorage.getItem("globalCosts") || "{}");
  const [warp, setWarp] = useState(saved.warp || 0);
  const [weft, setWeft] = useState(saved.weft || 0);

  // Update warp
  useEffect(() => {
    window.globalCosts = window.globalCosts || {};
    window.globalCosts.warp = Number(warp);

    // Save to localStorage
    localStorage.setItem("globalCosts", JSON.stringify(window.globalCosts));

    // Trigger cost calculation
    window.dispatchEvent(new Event("costUpdated"));
  }, [warp]);

  // Update weft
  useEffect(() => {
    window.globalCosts = window.globalCosts || {};
    window.globalCosts.weft = Number(weft);

    // Save to localStorage
    localStorage.setItem("globalCosts", JSON.stringify(window.globalCosts));

    // Trigger cost calculation
    window.dispatchEvent(new Event("costUpdated"));
  }, [weft]);

  return (
    <div className="flex space-x-2 mb-4">
      <div className="flex-1">
        <label className="block mb-1 font-medium text-gray-700">Warp</label>
        <select
          value={warp}
          onChange={e => setWarp(e.target.value)}
          className="w-full border rounded p-2"
        >
          <option value={0}>Select Warp</option>
          {yarnData.warp.map(y => (
            <option key={y.size} value={y.cost}>
              {y.size} - {y.cost}
            </option>
          ))}
        </select>
      </div>
      <div className="flex-1">
        <label className="block mb-1 font-medium text-gray-700">Weft</label>
        <select
          value={weft}
          onChange={e => setWeft(e.target.value)}
          className="w-full border rounded p-2"
        >
          <option value={0}>Select Weft</option>
          {yarnData.weft.map(y => (
            <option key={y.size} value={y.cost}>
              {y.size} - {y.cost}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
