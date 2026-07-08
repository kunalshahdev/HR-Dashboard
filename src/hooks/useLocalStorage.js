import { useState } from "react";

export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  function setAndPersist(next) {
    setValue((prev) => {
      const updated = typeof next === "function" ? next(prev) : next;
      localStorage.setItem(key, JSON.stringify(updated));
      return updated;
    });
  }

  return [value, setAndPersist];
}
