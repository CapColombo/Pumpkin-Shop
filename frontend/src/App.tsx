import { Spin } from "antd";
import { Suspense, lazy, useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import styled from "styled-components";
import { PrivateRoute } from "./components/common/PrivateRoute";
import { ScrollToTop } from "./components/common/ScrollToTop";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import { navLinks } from "./config/navigation";
import HomePage from "./pages/HomePage";
import { useAuthStore } from "./store/authStore";

const CatalogPage = lazy(() => import("./pages/CatalogPage"));
const ProductPage = lazy(() => import("./pages/ProductPage"));
const CartPage = lazy(() => import("./pages/CartPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const RegisterPage = lazy(() => import("./pages/RegisterPage"));
const CabinetPage = lazy(() => import("./pages/CabinetPage"));
const FavoritesPage = lazy(() => import("./pages/FavoritesPage"));
const AdminPage = lazy(() => import("./pages/admin/AdminPage"));

const Layout = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Main = styled.main`
  flex: 1;
`;

const LoaderWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
`;

const PageLoader = () => (
  <LoaderWrapper>
    <Spin size="large" description="Загрузка..." />
  </LoaderWrapper>
);

export default function App() {
  const { init } = useAuthStore();

  useEffect(() => {
    init();
  }, [init]);

  return (
    <Layout>
      <ScrollToTop />
      <Header navLinks={navLinks} />
      <Main>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/catalog/:slug" element={<CatalogPage />} />
            <Route path="/product/:slug" element={<ProductPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route path="/about" element={<HomePage section="about" />} />
            <Route path="/contacts" element={<HomePage section="contacts" />} />
            <Route path="/delivery" element={<HomePage section="delivery" />} />
            <Route path="/reviews" element={<HomePage section="reviews" />} />
            <Route path="/news" element={<HomePage section="news" />} />

            <Route element={<PrivateRoute />}>
              <Route path="/cart" element={<CartPage />} />
              <Route path="/cabinet" element={<CabinetPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
            </Route>

            <Route element={<PrivateRoute requiredRole="admin" />}>
              <Route path="/admin/*" element={<AdminPage />} />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </Main>
      <Footer navLinks={navLinks} />
    </Layout>
  );
}

const NotFoundPage = () => (
  <div style={{ textAlign: "center", padding: "60px 20px" }}>
    <h1 style={{ fontSize: 48, marginBottom: 16 }}>404</h1>
    <p style={{ fontSize: 18, color: "#6B6B6B" }}>Страница не найдена</p>
  </div>
);
