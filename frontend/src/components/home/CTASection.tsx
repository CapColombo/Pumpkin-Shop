import { Button, Card, Col, Row, Typography } from "antd";
import { memo } from "react";
import { colors } from "../../styles/theme";

export const CTASection = memo(() => {
  return (
    <Card
      style={{
        maxWidth: 1200,
        margin: "0 auto 56px",
        border: `1px solid ${colors.border}`,
        borderRadius: 16,
      }}
    >
      <Row gutter={[16, 16]} align="middle">
        <Col xs={24} md={14}>
          <Typography.Title level={4} style={{ margin: 0 }}>
            «Тыковка» — тепло и уют для вашего дома
          </Typography.Title>
          <p style={{ margin: "8px 0 0", color: colors.textSecondary }}>
            Декор, посуда и подарки ручной работы. Быстрая доставка по всей
            России.
          </p>
        </Col>
        <Col xs={24} md={10} style={{ textAlign: "right" }}>
          <Button type="primary" size="large" href="/catalog">
            Перейти в каталог
          </Button>
        </Col>
      </Row>
    </Card>
  );
});

CTASection.displayName = "CTASection";
