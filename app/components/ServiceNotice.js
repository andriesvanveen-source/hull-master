"use client";

import { useEffect, useRef, useState } from "react";
import SessionRouteRestore from "./SessionRouteRestore";
import styles from "./ServiceNotice.module.css";

const contactEmail = "andriesvanveen@gmail.com";
const maxTimerDelay = 2_147_483_647;
const millisecondsPerDay = 24 * 60 * 60 * 1000;

export default function ServiceNotice({ cutoff, initiallyDiscontinued, children }) {
  const [discontinued, setDiscontinued] = useState(initiallyDiscontinued);

  useEffect(() => {
    if (discontinued) return;

    let timer;
    function checkCutoff() {
      window.clearTimeout(timer);
      const remaining = cutoff - Date.now();
      if (remaining <= 0) {
        setDiscontinued(true);
        return;
      }
      timer = window.setTimeout(checkCutoff, Math.min(remaining, maxTimerDelay));
    }

    checkCutoff();
    window.addEventListener("pageshow", checkCutoff);
    document.addEventListener("visibilitychange", checkCutoff);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pageshow", checkCutoff);
      document.removeEventListener("visibilitychange", checkCutoff);
    };
  }, [cutoff, discontinued]);

  if (discontinued) {
    return (
      <main className={styles.discontinued}>
        <section className={styles.notice}>
          <h1>Hull Master is discontinued</h1>
          <p>The application is unavailable until further notice.</p>
          <p>Contact the administrator, Andries van Veen, at <ContactLink />.</p>
        </section>
      </main>
    );
  }

  return (
    <>
      <SessionRouteRestore />
      <AdvanceNotice cutoff={cutoff} />
      {children}
    </>
  );
}

function ContactLink() {
  return <a href={`mailto:${contactEmail}`}>{contactEmail}</a>;
}

function AdvanceNotice({ cutoff }) {
  const dialogRef = useRef(null);
  const [daysLeft, setDaysLeft] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  useEffect(() => {
    let timer;
    function updateCountdown() {
      window.clearTimeout(timer);
      const remaining = Math.max(0, cutoff - Date.now());
      setDaysLeft(Math.ceil(remaining / millisecondsPerDay));
      if (remaining > 0) {
        const untilMidnight = remaining % millisecondsPerDay || millisecondsPerDay;
        timer = window.setTimeout(updateCountdown, untilMidnight);
      }
    }

    updateCountdown();
    window.addEventListener("pageshow", updateCountdown);
    document.addEventListener("visibilitychange", updateCountdown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pageshow", updateCountdown);
      document.removeEventListener("visibilitychange", updateCountdown);
    };
  }, [cutoff]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.notice}
      aria-labelledby="service-notice-title"
      aria-describedby="service-notice-details"
    >
      <h2 id="service-notice-title">Hull Master service notice</h2>
      <div id="service-notice-details">
        <p>Hull Master is scheduled to close at the end of <strong>November 2026</strong>.</p>
        {daysLeft > 0 && <p>Scheduled closure in {daysLeft} {daysLeft === 1 ? "day" : "days"}.</p>}
        <p>
          Your former colleague Andries van Veen built Hull Master on his own initiative and with
          his own resources. He covers its monthly running costs and shared the app with colleagues
          as a gesture of goodwill during his employment.
        </p>
        <p>
          Feel free to contact Andries at <ContactLink /> to discuss a possible company subscription
          or purchase.
        </p>
      </div>
      <form method="dialog">
        <button type="submit">Continue to Hull Master</button>
      </form>
    </dialog>
  );
}
