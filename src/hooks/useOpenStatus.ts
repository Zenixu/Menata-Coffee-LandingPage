import { useState, useEffect } from "react";
import { OPENING_HOURS } from "../lib/constants";

interface OpenStatus {
  isOpen: boolean;
  currentHours: string;
  nextEvent: string;
}

function timeToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export function useOpenStatus(): OpenStatus {
  const [status, setStatus] = useState<OpenStatus>({
    isOpen: false,
    currentHours: "",
    nextEvent: "",
  });

  useEffect(() => {
    function calculate() {
      const now = new Date();
      const day = now.getDay(); // 0 = Sunday
      const currentMinutes = now.getHours() * 60 + now.getMinutes();

      const todaySchedule = OPENING_HOURS.find((s) =>
        s.dayIndices.includes(day)
      );

      if (!todaySchedule) {
        setStatus({ isOpen: false, currentHours: "Tutup hari ini", nextEvent: "" });
        return;
      }

      const openMinutes = timeToMinutes(todaySchedule.open);
      const closeMinutes = timeToMinutes(todaySchedule.close);
      const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;

      const formatTime = (t: string) => t;

      setStatus({
        isOpen,
        currentHours: `${formatTime(todaySchedule.open)} – ${formatTime(todaySchedule.close)}`,
        nextEvent: isOpen
          ? `Tutup pukul ${todaySchedule.close}`
          : currentMinutes < openMinutes
          ? `Buka pukul ${todaySchedule.open}`
          : "Sudah tutup hari ini",
      });
    }

    calculate();
    const interval = setInterval(calculate, 60000);
    return () => clearInterval(interval);
  }, []);

  return status;
}
