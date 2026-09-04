import { CreditCardOutlined } from "@ant-design/icons";
import { Button, Card, Input, Space, Typography } from "antd";
import React, { memo, useCallback } from "react";
import { CartItem } from "../../store/cartStore";
import {
  ContinueLink,
  TotalPrice,
  TotalRow,
} from "../../styles/pages/Cart.styles";

interface CartSummaryProps {
  items: CartItem[];
  total: () => number;
  count: () => number;
  contact: {
    name: string;
    phone: string;
    address: string;
    email: string;
  };
  onContactChange: (contact: any) => void;
  onCheckout: () => void;
  processing: boolean;
}

export const CartSummary = memo(
  ({
    items,
    total,
    count,
    contact,
    onContactChange,
    onCheckout,
    processing,
  }: CartSummaryProps) => {
    const isEmpty = items.length === 0;

    const handleChange = useCallback(
      (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
        onContactChange({ ...contact, [field]: e.target.value });
      },
      [contact, onContactChange],
    );

    return (
      <Card title="Ваш заказ">
        <TotalRow>
          <span>Товары ({count()})</span>
          <span>{total().toLocaleString("ru-RU")} ₽</span>
        </TotalRow>

        <TotalRow>
          <span>Доставка</span>
          <span>Бесплатно</span>
        </TotalRow>

        <Card size="small" style={{ margin: "12px 0", background: "#fff7ea" }}>
          <Typography.Title level={5} style={{ marginTop: 0 }}>
            Контактные данные для доставки
          </Typography.Title>
          <Space orientation="vertical" style={{ width: "100%" }} size={10}>
            <Input
              placeholder="ФИО"
              value={contact.name}
              onChange={handleChange("name")}
            />
            <Input
              placeholder="Телефон"
              value={contact.phone}
              onChange={handleChange("phone")}
            />
            <Input
              placeholder="Email"
              value={contact.email}
              onChange={handleChange("email")}
            />
            <Input
              placeholder="Адрес доставки почтой"
              value={contact.address}
              onChange={handleChange("address")}
            />
          </Space>
        </Card>

        <div
          style={{
            fontWeight: 800,
            fontSize: 24,
            display: "flex",
            justifyContent: "space-between",
            margin: "8px 0 16px",
          }}
        >
          <span>Итого</span>
          <TotalPrice>{total().toLocaleString("ru-RU")} ₽</TotalPrice>
        </div>

        <Button
          type="primary"
          size="large"
          block
          loading={processing}
          onClick={onCheckout}
          icon={<CreditCardOutlined />}
          disabled={isEmpty}
        >
          Перейти к оплате
        </Button>

        <ContinueLink to="/catalog">Продолжить покупки</ContinueLink>
      </Card>
    );
  },
);

CartSummary.displayName = "CartSummary";
