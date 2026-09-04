import { PayCircleOutlined } from "@ant-design/icons";
import { Button, Modal, Result, Select, Typography } from "antd";
import { memo, useCallback } from "react";
import { colors } from "../../styles/theme";

interface PaymentModalProps {
  open: boolean;
  result: { kind: string; ref: string } | null;
  payMethod: string;
  onPayMethodChange: (value: string) => void;
  onClose: () => void;
  onPay: () => void;
  total: () => number;
  orderId?: number;
}

const payOptions = [
  { value: "card", label: "Банковская карта" },
  { value: "sbp", label: "СБП (по QR-коду)" },
  { value: "invoice", label: "Счет для юрлиц" },
];

export const PaymentModal = memo(
  ({
    open,
    result,
    payMethod,
    onPayMethodChange,
    onClose,
    onPay,
    total,
  }: PaymentModalProps) => {
    const handleCancel = useCallback(() => {
      if (result?.kind !== "processing") {
        onClose();
      }
    }, [result, onClose]);

    const title =
      result?.kind === "success" ? "Оплата прошла!" : "Оплата заказа";

    if (result?.kind === "processing") {
      return (
        <Modal open={open} onCancel={handleCancel} footer={null} title={title}>
          <div style={{ textAlign: "center", padding: 20 }}>
            <PayCircleOutlined
              style={{ fontSize: 56, color: colors.primary }}
            />
            <Typography.Title level={4}>
              Выберите способ оплаты
            </Typography.Title>

            <Select
              value={payMethod}
              onChange={onPayMethodChange}
              style={{ width: "100%", margin: "12px 0" }}
              options={payOptions}
            />

            <p style={{ color: colors.textSecondary }}>
              Платёжный ключ: «Банк Тыковка». Номер операции: {result.ref}
            </p>

            <Button type="primary" block size="large" onClick={onPay}>
              Оплатить {total().toLocaleString("ru-RU")} ₽
            </Button>
          </div>
        </Modal>
      );
    }

    if (result?.kind === "success") {
      return (
        <Modal open={open} onCancel={onClose} footer={null} title={title}>
          <Result
            status="success"
            title="Оплата прошла успешно!"
            subTitle={`Заказ ${result.ref} оплачен. Скоро уже будет готов к отправке.`}
            extra={
              <Button type="primary" href="/catalog">
                Вернуться в каталог
              </Button>
            }
          />
        </Modal>
      );
    }

    return null;
  },
);

PaymentModal.displayName = "PaymentModal";
