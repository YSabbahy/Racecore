import { Suspense, lazy } from "react";
import { Routes, Route, useParams } from "react-router-dom";
import Layout from "./components/Layout";
import PageLoader from "./components/PageLoader";
import Home from "./pages/Home";

// Everything except Home is loaded on demand: each page becomes its own
// chunk, so visiting "/" only downloads Home's code instead of the whole
// site (Checkout, Account, Dealers, etc. were previously bundled into the
// same initial JS file as Home).
const Shop = lazy(() => import("./pages/Shop"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const Kit = lazy(() => import("./pages/Kit"));
const Cart = lazy(() => import("./pages/Cart"));
const Checkout = lazy(() => import("./pages/Checkout"));
const OrderConfirmation = lazy(() => import("./pages/OrderConfirmation"));
const Wishlist = lazy(() => import("./pages/Wishlist"));
const Contact = lazy(() => import("./pages/Contact"));
const Events = lazy(() => import("./pages/Events"));
const TrackDays = lazy(() => import("./pages/TrackDays"));
const Warranty = lazy(() => import("./pages/Warranty"));
const Dealers = lazy(() => import("./pages/Dealers"));
const Account = lazy(() => import("./pages/Account"));
const Admin = lazy(() => import("./pages/Admin"));
const Info = lazy(() => import("./pages/Info"));
const NotFound = lazy(() => import("./pages/NotFound"));

// ProductDetail keeps local state (selected gallery image, quantity) that
// only makes sense for the product currently shown. React Router reuses the
// same component instance across "/product/:slug" navigations (e.g. clicking
// a related-product card), so without a key tied to the slug that state
// would leak from one product to the next. Keying by slug forces a clean
// remount whenever the product actually changes.
function ProductDetailPage() {
  const { slug } = useParams();
  return <ProductDetail key={slug} />;
}

function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="shop" element={<Shop />} />
          <Route path="product/:slug" element={<ProductDetailPage />} />
          <Route path="kit" element={<Kit />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="order-confirmation" element={<OrderConfirmation />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="contact" element={<Contact />} />
          <Route path="events" element={<Events />} />
          <Route path="track-days" element={<TrackDays />} />
          <Route path="warranty" element={<Warranty />} />
          <Route path="dealers" element={<Dealers />} />
          <Route path="account" element={<Account />} />
          <Route path="admin" element={<Admin />} />
          <Route path="info/:slug" element={<Info />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
