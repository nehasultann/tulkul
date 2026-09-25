"use client";

import { useState } from "react";

export default function PhoneAuth({
  onAuthenticated,
}: {
  onAuthenticated: () => void;
}) {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function sendOtp() {
    if (phone.length !== 10) {
      setError("Enter a valid 10-digit phone number");
      return;
    }
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not send the code");
        return;
      }
      setStep("otp");
    } catch {
      setError("Network error — please try again");
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp() {
    if (otp.length !== 6) {
      setError("Enter the 6-digit code");
      return;
    }
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, code: otp }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not verify the code");
        return;
      }
      onAuthenticated();
    } catch {
      setError("Network error — please try again");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2 className="font-serif text-xl text-ink">
        {step === "phone" ? "Log in to checkout" : "Enter the code"}
      </h2>
      <p className="mt-1 text-sm text-walnut-light">
        {step === "phone"
          ? "We'll text you a one-time code to verify your number."
          : `Sent to +91 ${phone}`}
      </p>

      {step === "phone" ? (
        <div className="mt-3 flex flex-col gap-2.5">
          <div className="flex items-center overflow-hidden rounded-xl border border-tan-dark bg-cream/50 focus-within:border-rust">
            <span className="border-r border-tan-dark px-3 py-2.5 text-sm text-walnut">
              +91
            </span>
            <input
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              placeholder="98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
              onKeyDown={(e) => e.key === "Enter" && sendOtp()}
              className="w-full bg-transparent px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-walnut-light"
            />
          </div>
          {error && <p className="text-xs text-rust">{error}</p>}
          <button
            type="button"
            onClick={sendOtp}
            disabled={loading}
            className="rounded-full bg-rust px-6 py-3 text-sm font-medium uppercase tracking-wider text-cream transition-colors hover:bg-rust-dark disabled:opacity-60"
          >
            {loading ? "Sending…" : "Send OTP"}
          </button>
        </div>
      ) : (
        <div className="mt-3 flex flex-col gap-2.5">
          <input
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            placeholder="6-digit code"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            onKeyDown={(e) => e.key === "Enter" && verifyOtp()}
            className="rounded-xl border border-tan-dark bg-cream/50 px-3.5 py-2.5 text-center text-sm tracking-[0.3em] text-ink outline-none transition-colors placeholder:tracking-normal placeholder:text-walnut-light focus:border-rust"
          />
          {error && <p className="text-xs text-rust">{error}</p>}
          <button
            type="button"
            onClick={verifyOtp}
            disabled={loading}
            className="rounded-full bg-rust px-6 py-3 text-sm font-medium uppercase tracking-wider text-cream transition-colors hover:bg-rust-dark disabled:opacity-60"
          >
            {loading ? "Verifying…" : "Verify & Continue"}
          </button>
          <button
            type="button"
            onClick={() => {
              setStep("phone");
              setOtp("");
              setError(null);
            }}
            className="text-xs uppercase tracking-wider text-walnut-light transition-colors hover:text-rust"
          >
            Change number
          </button>
        </div>
      )}
    </div>
  );
}
