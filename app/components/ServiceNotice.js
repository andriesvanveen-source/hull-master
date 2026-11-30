"use client";

import { useEffect, useRef, useState } from "react";
import SessionRouteRestore from "./SessionRouteRestore";
import styles from "./ServiceNotice.module.css";

const contactEmail = "andriesvanveen@gmail.com";
const maxTimerDelay = 2_147_483_647;
const millisecondsPerDay = 24 * 60 * 60 * 1000;
const reminderDuration = 14 * millisecondsPerDay;

export default function ServiceNotice({ cutoff, initialTime, children }) {
  const [currentTime, setCurrentTime] = useState(initialTime);
  const reminderStart = cutoff - reminderDuration;

  useEffect(() => {
    let timer;
    function checkCutoff() {
      window.clearTimeout(timer);
      const now = Date.now();
      setCurrentTime(now);
      if (now >= cutoff) return;

      const remaining = cutoff - now;
      const delay = now < reminderStart
        ? reminderStart - now
        : remaining % millisecondsPerDay || millisecondsPerDay;
      timer = window.setTimeout(checkCutoff, Math.min(delay, maxTimerDelay));
    }

    checkCutoff();
    window.addEventListener("pageshow", checkCutoff);
    document.addEventListener("visibilitychange", checkCutoff);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pageshow", checkCutoff);
      document.removeEventListener("visibilitychange", checkCutoff);
    };
  }, [cutoff, reminderStart]);

  if (currentTime >= cutoff) {
    return (
      <main className={styles.discontinued}>
        <section className={styles.notice}>
          <h1>Hull Master access is suspended</h1>
          <p>The current company subscription ended on <strong>31 May 2027</strong>.</p>
          <p>Contact Andries van Veen at <ContactLink /> to arrange renewal.</p>
        </section>
      </main>
    );
  }

  return (
    <>
      <SessionRouteRestore />
      {currentTime >= reminderStart && (
        <AdvanceNotice daysLeft={Math.ceil((cutoff - currentTime) / millisecondsPerDay)} />
      )}
      {children}
    </>
  );
}

function ContactLink() {
  return <a href={`mailto:${contactEmail}`}>{contactEmail}</a>;
}

function AdvanceNotice({ daysLeft }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.notice}
      aria-labelledby="service-notice-title"
      aria-describedby="service-notice-details"
    >
      <h2 id="service-notice-title">Hull Master subscription reminder</h2>
      <div id="service-notice-details">
        <p>The current company subscription includes access until <strong>31 May 2027</strong>.</p>
        <p>
          Access will be suspended in {daysLeft} {daysLeft === 1 ? "day" : "days"} unless the
          subscription is renewed.
        </p>
        <p>
          Contact Andries van Veen at <ContactLink /> to arrange renewal.
        </p>
      </div>
      <form method="dialog">
        <button type="submit">Continue to Hull Master</button>
      </form>
    </dialog>
  );
}
