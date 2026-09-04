import { CartTableWrapper } from "@/styles/components/CartTable.styles";
import { DeleteOutlined } from "@ant-design/icons";
import { Button, InputNumber, Space, Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import { memo, useMemo } from "react";
import { Link } from "react-router-dom";
import { CartItem, useCartStore } from "../../store/cartStore";

interface CartTableProps {
  items: CartItem[];
}

export const CartTable = memo(({ items }: CartTableProps) => {
  const { setQty, remove } = useCartStore();

  const columns: ColumnsType<CartItem> = useMemo(
    () => [
      {
        title: "Товар",
        key: "product",
        render: (_, record) => (
          <Space>
            <img
              src={record.image}
              alt={record.name}
              style={{
                width: 50,
                height: 50,
                objectFit: "contain",
                background: "#fdf3e4",
                borderRadius: 8,
              }}
            />
            <Link
              to={`/product/${record.productId}`}
              style={{ fontWeight: 500 }}
            >
              {record.name}
            </Link>
          </Space>
        ),
      },
      {
        title: "Цена",
        key: "price",
        render: (_, record) => (
          <span>{record.price.toLocaleString("ru-RU")} ₽</span>
        ),
      },
      {
        title: "Кол-во",
        key: "qty",
        className: "col-qty",
        render: (_, record) => {
          const maxQty = record.maxQty ?? 99;
          const isMax = record.qty >= maxQty;

          return (
            <Space>
              <Button
                size="small"
                onClick={() => setQty(record.productId, record.qty - 1)}
                disabled={record.qty <= 1}
              >
                -
              </Button>
              <InputNumber
                min={1}
                max={maxQty}
                value={record.qty}
                onChange={(v) => setQty(record.productId, v || 1)}
                style={{ width: 60 }}
                size="small"
              />
              <Button
                size="small"
                onClick={() => setQty(record.productId, record.qty + 1)}
                disabled={isMax}
              >
                +
              </Button>
              {maxQty < 99 && (
                <span style={{ fontSize: 12, color: "#888" }}>
                  (доступно {maxQty})
                </span>
              )}
            </Space>
          );
        },
      },
      {
        title: "Сумма",
        key: "sum",
        render: (_, record) => (
          <b>{(record.price * record.qty).toLocaleString("ru-RU")} ₽</b>
        ),
      },
      {
        title: "",
        key: "del",
        width: 60,
        render: (_, record) => (
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            onClick={() => remove(record.productId)}
          />
        ),
      },
    ],
    [setQty, remove],
  );

  const dataSource = useMemo(
    () => items.map((i) => ({ ...i, key: i.productId })),
    [items],
  );

  return (
    <CartTableWrapper>
      <Table<CartItem>
        dataSource={dataSource}
        columns={columns}
        pagination={false}
        rowKey="key"
        locale={{ emptyText: "Корзина пуста" }}
        className="cart-table"
      />
    </CartTableWrapper>
  );
});

CartTable.displayName = "CartTable";
