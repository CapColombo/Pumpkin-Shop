import { ordersApi, paymentsApi } from "@/api";
import { CartItem } from "@/store/cartStore";
import { message } from "antd";
import { useCallback, useState } from "react";

interface UseCheckoutProps {
  items: CartItem[];
  total: () => number;
  contact: {
    name: string;
    phone: string;
    address: string;
    email: string;
  };
  payMethod: string;
  clear: () => void;
}

interface PaymentResult {
  kind: "processing" | "success";
  ref: string;
}

export const useCheckout = ({
  items,
  total,
  contact,
  payMethod,
  clear,
}: UseCheckoutProps) => {
  const [processing, setProcessing] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [result, setResult] = useState<PaymentResult | null>(null);
  const [order, setOrder] = useState<any>(null);

  const isEmpty = items.length === 0;

  const openPayment = useCallback(async (ord: any) => {
    try {
      const res = await paymentsApi.initPayment(ord.id);
      setPaymentOpen(true);
      setResult({ kind: "processing", ref: res.paymentId });
    } catch {
      message.error("Не удалось инициализировать оплату");
    }
  }, []);

  const handleCheckout = useCallback(async () => {
    if (isEmpty) {
      message.warning("Корзина пуста");
      return;
    }

    if (!contact.name || !contact.phone || !contact.address) {
      message.warning("Заполните данные для доставки");
      return;
    }

    setProcessing(true);
    try {
      const created = await ordersApi.create({
        items: items.map((i) => ({
          productId: i.productId,
          quantity: i.qty,
          price: i.price,
          productName: i.name,
          productImage: i.image,
        })),
        total: total(),
        contact,
        payMethod,
      });

      setOrder(created);
      await openPayment(created);
    } catch (e: any) {
      message.error(e.response?.data?.message || "Ошибка оформления заказа");
    } finally {
      setProcessing(false);
    }
  }, [isEmpty, contact, items, total, payMethod, openPayment]);

  const handleSimulatePay = useCallback(() => {
    if (order) {
      setResult({ kind: "success", ref: `ORD-${order.id}` });
      clear();
    }
  }, [order, clear]);

  const handleClosePayment = useCallback(() => {
    setPaymentOpen(false);
  }, []);

  return {
    processing,
    paymentOpen,
    result,
    order,
    handleCheckout,
    handleSimulatePay,
    handleClosePayment,
  };
};
