import { SmsProvider } from "../types";
import { maskPin } from "../mask";

export const fakeSmsProvider: SmsProvider = {
  name: "fake",
  async send(to: string, text: string) {
    if (process.env.NODE_ENV !== "production") {
      console.log(`[SMS SENDER: FAKE] Sending SMS to ${to}: ${maskPin(text)}`);
    }
    return { ok: true, id: `mock_sms_${Date.now()}` };
  },
};

