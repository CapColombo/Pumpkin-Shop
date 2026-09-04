import { UserOutlined } from "@ant-design/icons";
import { Avatar, Card, Col, Form, Input, Row, Tag } from "antd";
import { memo } from "react";
import {
  AvatarEmail,
  AvatarName,
  AvatarWrapper,
  SaveButton,
} from "../../styles/pages/Cabinet.styles";
import { colors } from "../../styles/theme";
import { User } from "../../types";

interface ProfileTabProps {
  user: User | null;
  form: any;
  loading: boolean;
  onSave: (values: any) => void;
}

export const ProfileTab = memo(
  ({ user, form, loading, onSave }: ProfileTabProps) => {
    const roleLabel = user?.role === "admin" ? "Администратор" : "Покупатель";
    const roleColor = user?.role === "admin" ? "gold" : "blue";

    return (
      <Row gutter={[24, 24]}>
        <Col xs={24} md={8}>
          <Card>
            <AvatarWrapper>
              <Avatar
                size={96}
                style={{ background: colors.primary, fontSize: 40 }}
                icon={<UserOutlined />}
              />
              <AvatarName>{user?.name || "Пользователь"}</AvatarName>
              <AvatarEmail>{user?.email}</AvatarEmail>
              <Tag color={roleColor}>{roleLabel}</Tag>
            </AvatarWrapper>
          </Card>
        </Col>

        <Col xs={24} md={16}>
          <Card title="Мои данные">
            <Form form={form} layout="vertical" onFinish={onSave}>
              <Form.Item
                name="name"
                label="ФИО"
                rules={[{ required: true, message: "Введите ФИО" }]}
              >
                <Input size="large" placeholder="Иванов Иван Иванович" />
              </Form.Item>

              <Form.Item
                name="email"
                label="Email"
                rules={[{ required: true, message: "Введите email" }]}
              >
                <Input size="large" disabled />
              </Form.Item>

              <Form.Item name="phone" label="Телефон">
                <Input size="large" placeholder="+7 (999) 999-99-99" />
              </Form.Item>

              <Form.Item name="address" label="Адрес для доставки почтой">
                <Input size="large" placeholder="Город, улица, дом, квартира" />
              </Form.Item>

              <SaveButton
                type="primary"
                htmlType="submit"
                size="large"
                loading={loading}
              >
                Сохранить
              </SaveButton>
            </Form>
          </Card>
        </Col>
      </Row>
    );
  },
);

ProfileTab.displayName = "ProfileTab";
