"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";

interface WeekData {
  weekNumber: string | number | null;
  lastUpdated: string;
}

export default function Home() {
  const [data, setData] = useState<WeekData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  if (loading) {
    return (
      <main className={styles.main}>
        <div className={styles.card}>
          <div className={styles.loader}></div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className={styles.main}>
        <div className={`${styles.card} ${styles.error}`}>
          <div className={styles.errorIcon}>⚠️</div>
          <div className={styles.errorText}>{error}</div>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.main}>
      <div className={styles.card}>
        {/* <div className={styles.label}>Week Number</div> */}
        <div className={styles.weekNumber}>{data?.weekNumber ?? "N/A"}</div>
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
