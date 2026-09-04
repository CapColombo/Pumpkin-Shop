import {
  BulbFilled,
  BulbOutlined,
  CloseOutlined,
  DownOutlined,
  HeartOutlined,
  MenuOutlined,
  ShoppingCartOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Avatar, Badge, Button, Drawer, Dropdown, message, Space } from "antd";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { categoriesApi } from "../../api";
import { useSettings } from "../../hooks/useSettings";
import { useTheme } from "../../hooks/useTheme";
import { useAuthStore } from "../../store/authStore";
import { useCartStore } from "../../store/cartStore";
import {
  ActionBtn,
  DrawerNav,
  Hamburger,
  HeaderWrap,
  Logo,
  MainBar,
  Nav,
  NavLink,
  RightActions,
  ThemeToggle,
  TopBar,
  TopLeft,
} from "../../styles/components/Header.styles";
import { Category } from "../../types";
import { ContactInfo, SocialLinks } from "../common";

const Header: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuthStore();
  const cartCount = useCartStore((s) => s.count());
  const [categories, setCategories] = useState<Category[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { toggleTheme, isDark } = useTheme();
  const { settings, loading } = useSettings();

  useEffect(() => {
    categoriesApi
      .list()
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  const handleLogout = useCallback(() => {
    logout();
    navigate("/");
    message.success("Вы вышли из аккаунта");
  }, [logout, navigate]);

  const categoryMenu = useMemo(
    () => ({
      items: categories.map((c) => ({
        key: c.id,
        label: <Link to={`/catalog/${c.slug}`}>{c.name}</Link>,
      })),
    }),
    [categories],
  );

  const userMenu = useMemo(
    () => ({
      items: [
        { key: "cabinet", label: <Link to="/cabinet">Кабинет</Link> },
        ...(user?.role === "admin"
          ? [{ key: "admin", label: <Link to="/admin">Администратор</Link> }]
          : []),
        { type: "divider" as const },
        { key: "logout", label: "Выйти" },
      ],
      onClick: ({ key }: { key: string }) => {
        if (key === "logout") handleLogout();
      },
    }),
    [user, handleLogout],
  );

  const userName = useMemo(() => {
    if (!user) return "";
    return user.name?.split(" ")[0] || user.email;
  }, [user]);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  if (loading || !settings.isActive) return null;

  return (
    <HeaderWrap>
      <TopBar>
        <TopLeft>
          <ContactInfo phone={settings.phone} email={settings.email} />
        </TopLeft>
        <SocialLinks links={settings.socialLinks} />
        <ThemeToggle onClick={toggleTheme} $isDark={isDark}>
          {isDark ? <BulbFilled /> : <BulbOutlined />}
        </ThemeToggle>
      </TopBar>

      <MainBar>
        <Hamburger
          type="text"
          icon={<MenuOutlined />}
          onClick={() => setDrawerOpen(true)}
        />
        <Logo to="/">
          <img
            src={settings.shopLogo || "/pumpkin.svg"}
            alt={settings.shopName}
          />
          <span>{settings.shopName}</span>
        </Logo>

        <Nav>
          <Dropdown menu={categoryMenu} placement="bottomLeft">
            <NavLink to="/catalog" onClick={(e) => e.preventDefault()}>
              <Space size={4}>
                Каталог <DownOutlined style={{ fontSize: 10 }} />
              </Space>
            </NavLink>
          </Dropdown>
          {settings.navLinks
            .filter((l) => l.isActive)
            .map((link) => (
              <NavLink key={link.path} to={link.path}>
                {link.label}
              </NavLink>
            ))}
        </Nav>

        <RightActions>
          <ActionBtn to="/favorites">
            <Badge>
              <HeartOutlined style={{ fontSize: 18 }} />
            </Badge>
          </ActionBtn>
          <ActionBtn to="/cart">
            <Badge count={cartCount} color="#D97A2B">
              <ShoppingCartOutlined style={{ fontSize: 18 }} />
            </Badge>
          </ActionBtn>
          {isAuthenticated ? (
            <Dropdown menu={userMenu} placement="bottomRight">
              <ActionBtn to="/cabinet" onClick={(e) => e.preventDefault()}>
                <Avatar
                  size="small"
                  style={{ background: "#D97A2B" }}
                  icon={<UserOutlined />}
                />
                <span>{userName}</span>
              </ActionBtn>
            </Dropdown>
          ) : (
            <ActionBtn to="/login">
              <UserOutlined /> Личный кабинет
            </ActionBtn>
          )}
        </RightActions>
      </MainBar>

      <Drawer
        title="Меню"
        placement="right"
        open={drawerOpen}
        onClose={closeDrawer}
        closeIcon={<CloseOutlined />}
        size={320}
      >
        <DrawerNav onClick={closeDrawer}>
          <Link to="/catalog">Каталог</Link>
          {settings.navLinks
            .filter((l) => l.isActive)
            .map((link) => (
              <Link key={link.path} to={link.path}>
                {link.label}
              </Link>
            ))}
          <Link to="/favorites">Избранное</Link>
          <Link to="/cart">Корзина</Link>
          {isAuthenticated ? (
            <>
              <Link to="/cabinet">Личный кабинет</Link>
              {user?.role === "admin" && <Link to="/admin">Администратор</Link>}
              <Link to="/" onClick={handleLogout}>
                Выйти
              </Link>
            </>
          ) : (
            <Link to="/login">Войти</Link>
          )}
          <div className="theme-toggle-btn">
            <Button
              onClick={toggleTheme}
              icon={isDark ? <BulbFilled /> : <BulbOutlined />}
              block
            >
              {isDark ? "Светлая тема" : "Тёмная тема"}
            </Button>
          </div>
        </DrawerNav>
      </Drawer>
    </HeaderWrap>
  );
};

export default Header;
