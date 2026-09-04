import { useCartSync } from "@/hooks/cart/useCartSync";
import { useCheckout } from "@/hooks/cart/useCheckout";
import { ShoppingCartOutlined } from "@ant-design/icons";
import { Button, Card, Typography } from "antd";
import { useState } from "react";
import { CartSummary } from "../components/cart/CartSummary";
import { CartTable } from "../components/cart/CartTable";
import { PaymentModal } from "../components/cart/PaymentModal";
import { DEFAULT_CONTACT } from "../constants/cart";
import { useCartStore } from "../store/cartStore";
import {
  CartGrid,
  EmptyWrapper,
  SummaryWrapper,
  Wrapper,
} from "../styles/pages/Cart.styles";
import { colors } from "../styles/theme";

export default function CartPage() {
  const { items, clear, total, count, updateMaxQty } = useCartStore();

  const [contact, setContact] = useState(DEFAULT_CONTACT);
  const [payMethod, setPayMethod] = useState("card");

  const isEmpty = items.length === 0;

  useCartSync({
    items,
    updateMaxQty,
    onError: (error) => console.error(error),
  });

  const {
    processing,
    paymentOpen,
    result,
    order,
    handleCheckout,
    handleSimulatePay,
    handleClosePayment,
  } = useCheckout({
    items,
    total,
    contact,
    payMethod,
    clear,
  });

  if (isEmpty && !result) {
    return (
      <Wrapper>
        <Card>
          <EmptyWrapper>
            <ShoppingCartOutlined
              style={{ fontSize: 60, color: colors.primary }}
            />
            <Typography.Title level={3}>Корзина пуста</Typography.Title>
            <p>Загляните в каталог и добавьте понравившиеся товары!</p>
            <Button type="primary" size="large" href="/catalog">
              Перейти в каталог
            </Button>
          </EmptyWrapper>
        </Card>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      <Typography.Title level={2}>Корзина</Typography.Title>

      <CartGrid>
        <div>
          <CartTable items={items} />
        </div>

        <SummaryWrapper>
          <CartSummary
            items={items}
            total={total}
            count={count}
            contact={contact}
            onContactChange={setContact}
            onCheckout={handleCheckout}
            processing={processing}
          />
        </SummaryWrapper>
      </CartGrid>

      <PaymentModal
        open={paymentOpen}
        result={result}
        payMethod={payMethod}
        onPayMethodChange={setPayMethod}
        onClose={handleClosePayment}
        onPay={handleSimulatePay}
        total={total}
        orderId={order?.id}
      />
    </Wrapper>
  );
}
