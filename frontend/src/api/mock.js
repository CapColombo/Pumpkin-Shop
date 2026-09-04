import axios from "axios";

// Mock local REST backend. Enabled unless VITE_USE_MOCK === 'false'.
// Requests still flow through the axios REST layer; when a real backend is
// configured (VITE_API_URL), set VITE_USE_MOCK=false to use it.
const useMock = import.meta.env.VITE_USE_MOCK !== "false";

const now = () => Date.now();
const iso = (o) => new Date(now() + o).toISOString();

export const categories = [
  { id: 1, name: "Декор", slug: "decor" },
  { id: 2, name: "Посуда", slug: "tableware" },
  { id: 3, name: "Подарки", slug: "gifts" },
  { id: 4, name: "Аксессуары", slug: "accessories" },
];

const productSeed = () => [
  {
    id: 1,
    categoryId: 1,
    name: "Керамическая тыква",
    price: 1890,
    oldPrice: 2400,
    image: "/products/pumpkin-ceramic.svg",
    description:
      "Декоративная керамическая тыква ручной работы. Привнесёт тепло и уют в любой интерьер.",
    createdAt: iso(-86400000 * 12),
    inStock: true,
    novelty: true,
    popular: true,
  },
  {
    id: 2,
    categoryId: 3,
    name: "Набор ароматических свечей «Осень»",
    price: 1290,
    oldPrice: 1600,
    image: "/products/candles.svg",
    description:
      "Три свечи с ароматами тыквенного пирога, корицы и карамели. 100% соевый воск.",
    createdAt: iso(-86400000 * 8),
    inStock: true,
    novelty: true,
    popular: true,
  },
  {
    id: 3,
    categoryId: 2,
    name: "Кружка «Листопад» 350 мл",
    price: 690,
    oldPrice: null,
    image: "/products/mug.svg",
    description:
      "Керамическая кружка с осенним рисунком. Надёжная эмаль, удобно держать.",
    createdAt: iso(-86400000 * 30),
    inStock: true,
    novelty: false,
    popular: true,
  },
  {
    id: 4,
    categoryId: 3,
    name: "Подушка-плед «Тыковка»",
    price: 2490,
    oldPrice: 3100,
    image: "/products/blanket.svg",
    description:
      "Мягкий плед с подушкой в виде тыквы. Флис, очень тёплый и уютный.",
    createdAt: iso(-86400000 * 20),
    inStock: false,
    novelty: true,
    popular: false,
  },
  {
    id: 5,
    categoryId: 4,
    name: "Шоппер «Уютная осень»",
    price: 790,
    oldPrice: null,
    image: "/products/tote.svg",
    description:
      "Хлопковый шоппер с принтом тыквы. Прочный и вместительный — на каждый день.",
    createdAt: iso(-86400000 * 5),
    inStock: true,
    novelty: true,
    popular: false,
  },
  {
    id: 6,
    categoryId: 2,
    name: "Тарелка «Осенние листья» 24 см",
    price: 990,
    oldPrice: null,
    image: "/products/plate.svg",
    description:
      "Керамическая тарелка глубокого цвета. Красива и в быту, и как элемент декора.",
    createdAt: iso(-86400000 * 40),
    inStock: true,
    novelty: false,
    popular: true,
  },
  {
    id: 7,
    categoryId: 4,
    name: "Брелок «Тыквочка»",
    price: 350,
    oldPrice: null,
    image: "/products/keyring.svg",
    description:
      "Симпатичный брелок из дерева в виде тыквы. Отличный небольшой подарок.",
    createdAt: iso(-86400000 * 15),
    inStock: true,
    novelty: false,
    popular: false,
  },
  {
    id: 8,
    categoryId: 3,
    name: "Пряник ручной работы «Тыковка»",
    price: 450,
    oldPrice: null,
    image: "/products/gingerbread.svg",
    description:
      "Ароматный имбирный пряник с глазурью. Красивая упаковка для подарка.",
    createdAt: iso(-86400000 * 2),
    inStock: true,
    novelty: true,
    popular: true,
  },
];

export const bannerSeed = () => [
  {
    id: 1,
    title: "Новая коллекция «Тыквенный сезон»",
    subtitle: "Тёплый декор и уютные вещи для вашего дома",
    text: "Скидка 20% на всю новую коллекцию до конца месяца. Дарите осень близким!",
    image: "/banners/pumpkin-banner.svg",
    buttonText: "Смотреть каталог",
    link: "/catalog",
    active: true,
  },
  {
    id: 2,
    title: "Подарки ручной работы",
    subtitle: "Сделаны с душой к вашим близким",
    text: "Более 50 поводов для подарка. Быстрая доставка по почте по всей стране.",
    image: "/banners/gifts-banner.svg",
    buttonText: "Выбрать подарок",
    link: "/catalog",
    active: true,
  },
];

let nextId = 100;

const data = {
  products: [...productSeed()],
  banners: [...bannerSeed()],
  orders: [],
  users: [
    {
      id: 1,
      email: "demo@tykovka.ru",
      password: "demo123",
      role: "admin",
      name: "Иванова Мария Петровна",
      phone: "+7 (900) 123-45-67",
      address: "г. Москва, ул. Тыквенная, д. 5, кв. 12",
      favorites: [1, 3],
    },
  ],
};

const safeUser = (u) => {
  if (!u) return null;
  const { password, ...rest } = u;
  return rest;
};

const mockAdapter = async (config) => {
  const method = (config.method || "get").toUpperCase();
  const url = config.url || "";
  const params = new URLSearchParams(new URL(url, "http://mock").search);
  const body = config.data
    ? (() => {
        try {
          return JSON.parse(config.data);
        } catch {
          return config.data;
        }
      })()
    : {};
  const token =
    config.headers && config.headers.Authorization
      ? config.headers.Authorization
      : "";
  const tokenEmail = decodeURIComponent(token.split("|")[1] || "");
  const currentUser = data.users.find((u) => u.email === tokenEmail);

  const ok = (dataObj, status = 200) => ({
    data: dataObj,
    status,
    statusText: "OK",
    headers: {},
    config,
  });
  const err = (msg, status) => ok({ message: msg }, status);
  const needAuth = () => (currentUser ? null : err("Не авторизован", 401));
  const path = url.split("?")[0];

  const isGet = method === "GET";
  const isPost = method === "POST";
  const isPut = method === "PUT";
  const isDelete = method === "DELETE";

  // ---- auth ----
  if (path === "/auth/login" && isPost) {
    const user = data.users.find(
      (u) => u.email === body.email && u.password === body.password,
    );
    if (!user) return err("Неверный email или пароль", 400);
    return ok({
      token: `mock.${user.id}.${encodeURIComponent(user.email)}`,
      user: safeUser(user),
    });
  }
  if (path === "/auth/register" && isPost) {
    if (data.users.some((u) => u.email === body.email))
      return err("Пользователь уже существует", 400);
    const user = {
      id: ++nextId,
      email: body.email,
      password: body.password || "123456",
      role: "user",
      name: body.name || "",
      phone: body.phone || "",
      address: "",
      favorites: [],
    };
    data.users.push(user);
    return ok({
      token: `mock.${user.id}.${encodeURIComponent(user.email)}`,
      user: safeUser(user),
    });
  }
  if (path === "/auth/me" && isGet) {
    const a = needAuth();
    if (a) return a;
    return ok(safeUser(currentUser));
  }

  // ---- categories ----
  if (path === "/categories" && isGet) return ok(categories);
  if (path === "/categories" && isPost) return ok({ ...body, id: ++nextId });

  // ---- products ----
  // 1. Получение списка товаров (с фильтрами)
  if (/^\/products(\?|$)/.test(path) && isGet) {
    let list = [...data.products];
    if (params.get("categoryId"))
      list = list.filter(
        (x) => x.categoryId === Number(params.get("categoryId")),
      );
    if (params.get("q"))
      list = list.filter((x) =>
        x.name.toLowerCase().includes(params.get("q").toLowerCase()),
      );
    if (params.get("novelty") === "true") list = list.filter((x) => x.novelty);
    if (params.get("popular") === "true") list = list.filter((x) => x.popular);
    return ok(list);
  }

  // 2. Получение конкретного товара по ID
  const idMatch = path.match(/^\/products\/(\d+)$/);
  if (idMatch && isGet) {
    const product = data.products.find((x) => x.id === Number(idMatch[1]));
    return ok(product || null);
  }

  // 3. Создание товара
  if (/^\/products(\?|$)/.test(path) && isPost)
    return ok({ ...body, id: ++nextId, createdAt: iso(0) });

  // 4. Обновление товара
  if (/^\/products\/\d+$/.test(path) && isPut)
    return ok({ ...body, id: Number(path.split("/").pop()) });

  // 5. Удаление товара
  if (/^\/products\/\d+$/.test(path) && isDelete) return ok({ ok: true });

  // ---- banners ----
  if (path === "/banners" && isGet)
    return ok(data.banners.filter((b) => b.active));
  if (path === "/banners" && isPost) return ok({ ...body, id: ++nextId });
  if (/^\/banners\/\d+$/.test(path) && isPut)
    return ok({ ...body, id: Number(path.split("/").pop()) });
  if (/^\/banners\/\d+$/.test(path) && isDelete) return ok({ ok: true });

  // ---- user ----
  if (path === "/user" && isPut) {
    const a = needAuth();
    if (a) return a;
    Object.assign(currentUser, body);
    return ok(safeUser(currentUser));
  }
  if (path === "/user/favorites" && isGet) {
    const a = needAuth();
    if (a) return a;
    return ok(
      data.products.filter((x) => currentUser.favorites.includes(x.id)),
    );
  }
  if (/^\/user\/favorites\/\d+$/.test(path) && isPost) {
    const a = needAuth();
    if (a) return a;
    const id = Number(path.split("/").pop());
    if (currentUser.favorites.includes(id))
      currentUser.favorites = currentUser.favorites.filter((x) => x !== id);
    else currentUser.favorites.push(id);
    return ok({ ok: true, favorites: currentUser.favorites });
  }

  // ---- orders ----
  if (path === "/orders" && isPost) {
    const a = needAuth();
    if (a && !body.public) return a;
    const order = { id: ++nextId, status: "new", createdAt: iso(0), ...body };
    data.orders.push(order);
    return ok(order);
  }
  if (path === "/orders" && isGet) {
    const a = needAuth();
    if (a) return a;
    return ok(data.orders);
  }

  // ---- payments ----
  if (/^\/payments\/init\/\d+$/.test(path) && isPost) {
    const orderId = Number(path.split("/").pop());
    return ok({
      orderId,
      paymentUrl: "/payment-mock",
      paymentId: `pay_${orderId}`,
    });
  }

  return err(`Mock: no route ${method} ${path}`, 404);
};

if (useMock) {
  axios.defaults.adapter = mockAdapter;
}

export default axios;
