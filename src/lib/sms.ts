import "server-only";

/**
 * Sends the OTP SMS through whichever provider is configured.
 *
 * With no provider configured the code is logged to the server console so the
 * flow is testable in development. That fallback is refused in production so a
 * misconfigured deploy fails loudly instead of silently not sending codes.
 */
export async function sendOtpSms(phone: string, code: string): Promise<void> {
  const provider = process.env.SMS_PROVIDER;
  const message = `${code} is your Tul Kul verification code. It expires in 5 minutes.`;

  if (provider === "twilio") {
    return sendViaTwilio(phone, message);
  }
  if (provider === "msg91") {
    return sendViaMsg91(phone, code);
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "No SMS provider configured — set SMS_PROVIDER to 'twilio' or 'msg91'"
    );
  }

  console.info(`\n[dev SMS] → ${phone}: ${message}\n`);
}

async function sendViaTwilio(phone: string, message: string): Promise<void> {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_FROM_NUMBER;

  if (!sid || !token || !from) {
    throw new Error("Twilio is selected but its credentials are incomplete");
  }

  const res = await fetch(
    `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Basic ${Buffer.from(`${sid}:${token}`).toString("base64")}`,
      },
      body: new URLSearchParams({ To: phone, From: from, Body: message }),
    }
  );

  if (!res.ok) {
    // Log the provider detail server-side; callers surface a generic message.
    console.error("Twilio send failed:", await res.text());
    throw new Error("Could not send the verification code");
  }
}

async function sendViaMsg91(phone: string, code: string): Promise<void> {
  const authKey = process.env.MSG91_AUTH_KEY;
  const templateId = process.env.MSG91_TEMPLATE_ID;

  if (!authKey || !templateId) {
    throw new Error("MSG91 is selected but its credentials are incomplete");
  }

  const res = await fetch("https://control.msg91.com/api/v5/otp", {
    method: "POST",
    headers: { "Content-Type": "application/json", authkey: authKey },
    body: JSON.stringify({
      template_id: templateId,
      mobile: phone.replace(/^\+/, ""),
      otp: code,
    }),
  });

  if (!res.ok) {
    console.error("MSG91 send failed:", await res.text());
    throw new Error("Could not send the verification code");
  }
}
