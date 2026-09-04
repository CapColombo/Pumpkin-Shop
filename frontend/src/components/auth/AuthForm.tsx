import {
  LockOutlined,
  MailOutlined,
  PhoneOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Alert, Button, Card, Form, Input, Typography } from "antd";
import { memo } from "react";
import { Link } from "react-router-dom";
import { AUTH_MESSAGES } from "../../constants/auth";
import { Header, Wrapper } from "../../styles/pages/Login.styles";

interface AuthFormProps {
  type: "login" | "register";
  loading: boolean;
  error: string | null;
  onSubmit: (values: any) => void;
  redirectLink: string;
  redirectText: string;
  redirectLabel: string;
}

export const AuthForm = memo(
  ({
    type,
    loading,
    error,
    onSubmit,
    redirectLink,
    redirectText,
    redirectLabel,
  }: AuthFormProps) => {
    const isLogin = type === "login";

    return (
      <Wrapper>
        <Card>
          <Header>
            <Typography.Title level={2}>
              {isLogin
                ? AUTH_MESSAGES.LOGIN_TITLE
                : AUTH_MESSAGES.REGISTER_TITLE}
            </Typography.Title>
          </Header>

          {error && (
            <Alert
              type="error"
              message={error}
              showIcon
              style={{ marginBottom: 16 }}
            />
          )}

          <Form layout="vertical" onFinish={onSubmit}>
            {!isLogin && (
              <Form.Item
                name="name"
                label="ФИО"
                rules={[
                  { required: true, message: AUTH_MESSAGES.NAME_REQUIRED },
                ]}
              >
                <Input
                  prefix={<UserOutlined />}
                  size="large"
                  placeholder={AUTH_MESSAGES.NAME_PLACEHOLDER}
                />
              </Form.Item>
            )}

            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: AUTH_MESSAGES.EMAIL_REQUIRED },
                { type: "email", message: AUTH_MESSAGES.EMAIL_INVALID },
              ]}
            >
              <Input
                prefix={<MailOutlined />}
                size="large"
                placeholder={AUTH_MESSAGES.EMAIL_PLACEHOLDER}
              />
            </Form.Item>

            {!isLogin && (
              <Form.Item name="phone" label="Телефон">
                <Input
                  prefix={<PhoneOutlined />}
                  size="large"
                  placeholder={AUTH_MESSAGES.PHONE_PLACEHOLDER}
                />
              </Form.Item>
            )}

            <Form.Item
              name="password"
              label="Пароль"
              rules={[
                { required: true, message: AUTH_MESSAGES.PASSWORD_REQUIRED },
                { min: 4, message: AUTH_MESSAGES.PASSWORD_MIN },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                size="large"
                placeholder={AUTH_MESSAGES.PASSWORD_PLACEHOLDER}
              />
            </Form.Item>

            {!isLogin && (
              <Form.Item
                name="confirmPassword"
                label="Подтверждение пароля"
                dependencies={["password"]}
                rules={[
                  {
                    required: true,
                    message: AUTH_MESSAGES.CONFIRM_PASSWORD_REQUIRED,
                  },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue("password") === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(
                        new Error(AUTH_MESSAGES.CONFIRM_PASSWORD_MISMATCH),
                      );
                    },
                  }),
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined />}
                  size="large"
                  placeholder={AUTH_MESSAGES.PASSWORD_PLACEHOLDER}
                />
              </Form.Item>
            )}

            <Button
              type="primary"
              htmlType="submit"
              block
              size="large"
              loading={loading}
            >
              {isLogin
                ? AUTH_MESSAGES.LOGIN_BUTTON
                : AUTH_MESSAGES.REGISTER_BUTTON}
            </Button>
          </Form>

          <div style={{ textAlign: "center", marginTop: 16 }}>
            {redirectText} <Link to={redirectLink}>{redirectLabel}</Link>
          </div>
        </Card>
      </Wrapper>
    );
  },
);

AuthForm.displayName = "AuthForm";
