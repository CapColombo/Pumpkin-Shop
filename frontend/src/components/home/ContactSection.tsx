import { PhoneOutlined } from "@ant-design/icons";
import { Button, Col, Input, Row, Space, message } from "antd";
import { useCallback, useState } from "react";
import {
  CallForm,
  FormDescription,
  FormTitle,
  MapWrap,
} from "../../styles/components/ContactSection.styles";
import {
  Section,
  SectionSubtitle,
  SectionTitle,
} from "../../styles/pages/Home.styles";

export const ContactSection = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = useCallback(() => {
    if (!name || !phone) {
      message.warning("Заполните имя и телефон");
      return;
    }

    setSending(true);
    setTimeout(() => {
      setSending(false);
      setName("");
      setPhone("");
      message.success("Заявка принята! Мы перезвоним в ближайшее время");
    }, 600);
  }, [name, phone]);

  return (
    <Section id="contacts">
      <SectionTitle>Контакты</SectionTitle>
      <SectionSubtitle>
        Свяжитесь с нами — мы на связи каждый день
      </SectionSubtitle>

      <Row gutter={[24, 24]}>
        <Col xs={24} md={10}>
          <CallForm>
            <FormTitle>Заказать звонок</FormTitle>
            <FormDescription>
              Оставьте имя и телефон — менеджер перезвонит в течение 15 минут.
            </FormDescription>

            <Space orientation="vertical" style={{ width: "100%" }}>
              <Input
                placeholder="Ваше имя"
                value={name}
                onChange={(e) => setName(e.target.value)}
                size="large"
              />
              <Input
                placeholder="+7 (___) ___-__-__"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                size="large"
              />
              <Button
                type="primary"
                size="large"
                block
                loading={sending}
                onClick={handleSubmit}
                icon={<PhoneOutlined />}
              >
                Хочу звонок
              </Button>
            </Space>
          </CallForm>
        </Col>

        <Col xs={24} md={14}>
          <MapWrap>
            <iframe
              title="Карта"
              loading="lazy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=37.59%2C55.70%2C37.70%2C55.78&layer=mapnik&marker=55.75%2C37.62"
            />
          </MapWrap>
        </Col>
      </Row>
    </Section>
  );
};
