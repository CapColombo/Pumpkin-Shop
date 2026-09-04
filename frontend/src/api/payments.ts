import { api, unwrap } from "./client";
import { PaymentInitResponse } from "./types";

export const paymentsApi = {
  initPayment: (orderId: number): Promise<PaymentInitResponse> =>
    unwrap(api.post<PaymentInitResponse>(`/payments/init/${orderId}`)),

  callback: (data: { paymentId: string; status: string }): Promise<void> =>
    unwrap(api.post("/payments/callback", data)),
};
