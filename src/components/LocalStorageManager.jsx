import { useEffect } from "react";

export const LocalStorageManager = () => {

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("globalCosts") || "{}");
    window.globalCosts = saved;

    window.dispatchEvent(new Event("costUpdated"));
  }, []);

 
  const saveToLocalStorage = (field, value) => {
    window.globalCosts = window.globalCosts || {};
    window.globalCosts[field] = value;
    localStorage.setItem("globalCosts", JSON.stringify(window.globalCosts));
    window.dispatchEvent(new Event("costUpdated"));
  };

  useEffect(() => {
    window.saveGlobalCost = saveToLocalStorage;
  }, []);

  return null; 
};
