"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";

interface WeekData {
  weekNumber: string | number | null;
  lastUpdated: string;
}

// Shrink the number's font so its text fits the card width on one line.
// Resets to the CSS size first, so it can also grow back when there is room.
function fitNumberToWidth(el: HTMLDivElement | null) {
  const card = el?.parentElement;
  if (!el || !card) return;

  el.style.fontSize = "";
  const cardStyle = getComputedStyle(card);
  const available =
    card.clientWidth -
    parseFloat(cardStyle.paddingLeft) -
    parseFloat(cardStyle.paddingRight);
  const needed = el.scrollWidth;

  if (needed > available) {
    const base = parseFloat(getComputedStyle(el).fontSize);
    el.style.fontSize = `${base * (available / needed) * 0.95}px`;
  }
}

export default function Home() {
  const [data, setData] = useState<WeekData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);
  const numberRef = useRef<HTMLDivElement | null>(null);

  const fetchWeekNumber = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/week-number");

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to fetch data");
      }

      const result = await response.json();
      setData(result);
      console.warn(result);
      setError(null);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeekNumber();

    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchWeekNumber, 30000);

    return () => clearInterval(interval);
  }, []);

  // Map the frame's smaller dimension to a font weight (300 at small sizes, 900 at large)
  // and expose it as --weight so CSS can use it. Re-attach when the rendered <main> changes.
  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;

    const updateWeight = () => {
      const size = Math.min(el.clientWidth, el.clientHeight);
      const t = Math.min(Math.max((size - 60) / 340, 0), 1);
      el.style.setProperty("--weight", String(Math.round(250 + t * 350)));
    };

    // Weight changes glyph width, so fit after updating it
    const updateLayout = () => {
      updateWeight();
      fitNumberToWidth(numberRef.current);
    };

    const observer = new ResizeObserver(updateLayout);
    observer.observe(el);
    updateLayout();

    return () => observer.disconnect();
  }, [loading, error, data]);

  if (loading) {
    return (
      <main className={styles.main} ref={mainRef}>
        <div className={styles.card}>
          <div className={styles.loader}></div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className={styles.main} ref={mainRef}>
        <div className={`${styles.card} ${styles.error}`}>
          <div className={styles.errorIcon}>⚠️</div>
          <div className={styles.errorText}>{error}</div>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.main} ref={mainRef}>
      <div className={styles.card}>
        {/* <div className={styles.label}>Week Number</div> */}
        <div className={styles.weekNumber} ref={numberRef}>
          {data?.weekNumber ?? "N/A"}
        </div>
        <div className={styles.lastUpdated}>
          Last updated:{" "}
          {data?.lastUpdated
            ? new Date(data.lastUpdated).toLocaleTimeString()
            : ""}
        </div>
      </div>
    </main>
  );
}
