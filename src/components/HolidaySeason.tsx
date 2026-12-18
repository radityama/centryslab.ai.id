"use client";

import { useEffect } from "react";
import { isHolidaySeason } from "../lib/season";

export function HolidaySeason() {
  useEffect(() => {
    const root = document.documentElement;
    if (isHolidaySeason(new Date())) root.dataset.season = "holiday";
    else delete root.dataset.season;
    return () => {
      delete root.dataset.season;
    };
  }, []);

  return null;
}
