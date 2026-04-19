"use client";

import { useState } from "react";

type CardState = "pending" | "sending" | "approved";

type EmailDraft = {
  to: string;
  subject: string;
  body: string;
};

const DEFAULT_EMAIL: EmailDraft = {
  to: "students@college.edu",
  subject: "Rescheduled Lab Exam",
  body: "Please note the lab exam is moved to Friday at 10 AM.",
};

export default function PendingActionCard() {
  const [state, setState] = useState<CardState>("pending");
  const [email, setEmail] = useState<EmailDraft>(DEFAULT_EMAIL);

  const isApproved = state === "approved";
  const isSending = state === "sending";
  const isLocked = isSending || isApproved;

  function handleApprove() {
    setState("sending");
    setTimeout(() => {
      setState("approved");
    }, 2000);
  }

  function handleReset() {
    setState("pending");
    setEmail(DEFAULT_EMAIL);
  }

  return (
    <div
      className={`
        rounded-2xl border p-6 shadow-lg transition-all duration-500
        ${isApproved
          ? "border-emerald-500/40 bg-emerald-950/40"
          : "border-white/10 bg-gray-900"}
      `}
    >
      {/* Header */}
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span
              className={`
                inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium
                ${isApproved
                  ? "bg-emerald-500/20 text-emerald-400"
                  : "bg-amber-500/20 text-amber-400"}
              `}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isApproved ? "bg-emerald-400" : "bg-amber-400 animate-pulse"
                }`}
              />
              {isApproved ? "Sent" : "Awaiting Approval"}
            </span>
          </div>
          <h2 className="mt-2 text-base font-semibold text-white">
            AI-drafted email
          </h2>
          <p className="mt-0.5 text-xs text-gray-500">
            {isLocked
              ? "Review complete."
              : "Edit the draft below, then approve to send."}
          </p>
        </div>

        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600/20 text-indigo-400">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        </div>
      </div>

      {/* Email form */}
      <div
        className={`
          rounded-xl border p-4 space-y-3 transition-colors duration-500
          ${isApproved
            ? "border-emerald-500/20 bg-emerald-950/20"
            : "border-white/5 bg-gray-800/60"}
        `}
      >
        {/* To */}
        <div className="flex items-center gap-3">
          <label className="w-16 shrink-0 text-sm text-gray-500">To</label>
          {isLocked ? (
            <span className="text-sm font-medium text-gray-200">{email.to}</span>
          ) : (
            <input
              type="email"
              value={email.to}
              onChange={(e) => setEmail({ ...email, to: e.target.value })}
              placeholder="recipient@example.com"
              className="flex-1 rounded-lg border border-white/10 bg-gray-900 px-3 py-1.5 text-sm text-gray-200 placeholder-gray-600 focus:border-indigo-500/60 focus:outline-none focus:ring-1 focus:ring-indigo-500/40"
            />
          )}
        </div>

        {/* Subject */}
        <div className="flex items-center gap-3">
          <label className="w-16 shrink-0 text-sm text-gray-500">Subject</label>
          {isLocked ? (
            <span className="text-sm font-medium text-gray-200">{email.subject}</span>
          ) : (
            <input
              type="text"
              value={email.subject}
              onChange={(e) => setEmail({ ...email, subject: e.target.value })}
              placeholder="Email subject"
              className="flex-1 rounded-lg border border-white/10 bg-gray-900 px-3 py-1.5 text-sm text-gray-200 placeholder-gray-600 focus:border-indigo-500/60 focus:outline-none focus:ring-1 focus:ring-indigo-500/40"
            />
          )}
        </div>

        <div className="border-t border-white/5" />

        {/* Body */}
        {isLocked ? (
          <p className="text-sm leading-relaxed text-gray-300">{email.body}</p>
        ) : (
          <textarea
            value={email.body}
            onChange={(e) => setEmail({ ...email, body: e.target.value })}
            placeholder="Write your email body here…"
            rows={4}
            className="w-full rounded-lg border border-white/10 bg-gray-900 px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:border-indigo-500/60 focus:outline-none focus:ring-1 focus:ring-indigo-500/40 resize-none"
          />
        )}
      </div>

      {/* Action row */}
      <div className="mt-5 flex items-center justify-between gap-3">
        {isApproved ? (
          <button
            onClick={handleReset}
            className="text-xs text-gray-600 underline underline-offset-2 hover:text-gray-400 transition-colors"
          >
            Reset
          </button>
        ) : (
          <p className="text-xs text-gray-600">
            {isSending
              ? "Sending to recipient…"
              : "Changes are saved automatically."}
          </p>
        )}

        <button
          onClick={handleApprove}
          disabled={
            isLocked ||
            !email.to.trim() ||
            !email.subject.trim() ||
            !email.body.trim()
          }
          className={`
            flex shrink-0 items-center gap-2 rounded-xl px-5 py-2.5
            text-sm font-semibold transition-all duration-300 focus:outline-none
            focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900
            ${isApproved
              ? "cursor-default bg-emerald-600/30 text-emerald-400"
              : isSending
              ? "cursor-not-allowed bg-indigo-700/50 text-indigo-300"
              : "bg-indigo-600 text-white hover:bg-indigo-500 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"}
          `}
        >
          {isSending && (
            <svg className="h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
          )}
          {isApproved ? "Approved ✅" : isSending ? "Sending..." : "Approve & Send"}
        </button>
      </div>
    </div>
  );
}