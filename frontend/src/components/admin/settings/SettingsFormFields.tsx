import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Divider, Form, Input, Space, Switch } from "antd";

export const SettingsFormFields = () => {
  return (
    <>
      <Divider>Основные</Divider>
      <Form.Item
        name="shopName"
        label="Название магазина"
        rules={[{ required: true, message: "Введите название" }]}
      >
        <Input placeholder="Тыковка" size="large" />
      </Form.Item>

      <Form.Item
        name="shopDescription"
        label="Описание магазина"
        rules={[{ required: true, message: "Введите описание" }]}
      >
        <Input.TextArea
          rows={3}
          placeholder="Описание магазина..."
          size="large"
        />
      </Form.Item>

      <Divider>Контакты</Divider>
      <Form.Item name="phone" label="Телефон" rules={[{ required: true }]}>
        <Input placeholder="+7 (800) 123-45-67" size="large" />
      </Form.Item>

      <Form.Item name="email" label="Email" rules={[{ required: true }]}>
        <Input placeholder="info@tykovka.ru" size="large" />
      </Form.Item>

      <Form.Item name="workingHours" label="Режим работы">
        <Input placeholder="Пн–Вс: 9:00 – 20:00" size="large" />
      </Form.Item>

      <Divider>Компания</Divider>
      <Form.Item name="companyName" label="Название компании">
        <Input placeholder="ИП Тыквенов В. А." size="large" />
      </Form.Item>

      <Form.Item name="ogrnip" label="ОГРНИП">
        <Input placeholder="312345678901234" size="large" />
      </Form.Item>

      <Form.Item name="inn" label="ИНН">
        <Input placeholder="123456789012" size="large" />
      </Form.Item>

      <Form.Item name="companyAddress" label="Адрес компании">
        <Input placeholder="г. Москва, ул. Тыквенная, д. 5" size="large" />
      </Form.Item>

      <Divider>Социальные сети</Divider>
      <Form.List name="socialLinks">
        {(fields, { add, remove }) => (
          <>
            {fields.map(({ key, name, ...rest }) => (
              <Space
                key={key}
                style={{ display: "flex", marginBottom: 8 }}
                align="baseline"
              >
                <Form.Item
                  {...rest}
                  name={[name, "platform"]}
                  label="Платформа"
                  rules={[{ required: true }]}
                >
                  <Input placeholder="instagram" style={{ width: 150 }} />
                </Form.Item>
                <Form.Item
                  {...rest}
                  name={[name, "url"]}
                  label="Ссылка"
                  rules={[{ required: true }]}
                >
                  <Input placeholder="https://..." style={{ width: 250 }} />
                </Form.Item>
                <Form.Item
                  {...rest}
                  name={[name, "label"]}
                  label="Название"
                  rules={[{ required: true }]}
                >
                  <Input placeholder="Instagram" style={{ width: 150 }} />
                </Form.Item>
                <Form.Item
                  {...rest}
                  name={[name, "isActive"]}
                  label="Активен"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
                <Button
                  type="text"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => remove(name)}
                />
              </Space>
            ))}
            <Button type="dashed" onClick={() => add()} icon={<PlusOutlined />}>
              Добавить соцсеть
            </Button>
          </>
        )}
      </Form.List>

      <Divider>Ссылки в навигации</Divider>
      <Form.List name="navLinks">
        {(fields, { add, remove }) => (
          <>
            {fields.map(({ key, name, ...rest }) => (
              <Space
                key={key}
                style={{ display: "flex", marginBottom: 8 }}
                align="baseline"
              >
                <Form.Item
                  {...rest}
                  name={[name, "path"]}
                  label="Путь"
                  rules={[{ required: true }]}
                >
                  <Input placeholder="/about" style={{ width: 150 }} />
                </Form.Item>
                <Form.Item
                  {...rest}
                  name={[name, "label"]}
                  label="Название"
                  rules={[{ required: true }]}
                >
                  <Input placeholder="О магазине" style={{ width: 150 }} />
                </Form.Item>
                <Form.Item
                  {...rest}
                  name={[name, "isActive"]}
                  label="Активен"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
                <Button
                  type="text"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => remove(name)}
                />
              </Space>
            ))}
            <Button type="dashed" onClick={() => add()} icon={<PlusOutlined />}>
              Добавить ссылку
            </Button>
          </>
        )}
      </Form.List>

      <Divider>Ссылки в футере</Divider>
      <Form.List name="footerLinks">
        {(fields, { add, remove }) => (
          <>
            {fields.map(({ key, name, ...rest }) => (
              <Space
                key={key}
                style={{ display: "flex", marginBottom: 8 }}
                align="baseline"
              >
                <Form.Item
                  {...rest}
                  name={[name, "path"]}
                  label="Путь"
                  rules={[{ required: true }]}
                >
                  <Input placeholder="/delivery" style={{ width: 150 }} />
                </Form.Item>
                <Form.Item
                  {...rest}
                  name={[name, "label"]}
                  label="Название"
                  rules={[{ required: true }]}
                >
                  <Input
                    placeholder="Доставка и оплата"
                    style={{ width: 150 }}
                  />
                </Form.Item>
                <Form.Item
                  {...rest}
                  name={[name, "isActive"]}
                  label="Активен"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
                <Button
                  type="text"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => remove(name)}
                />
              </Space>
            ))}
            <Button type="dashed" onClick={() => add()} icon={<PlusOutlined />}>
              Добавить ссылку
            </Button>
          </>
        )}
      </Form.List>

      {/* Статус */}
      <Divider>Статус</Divider>
      <Form.Item name="isActive" label="Сайт активен" valuePropName="checked">
        <Switch checkedChildren="Да" unCheckedChildren="Нет" />
      </Form.Item>
    </>
  );
};
