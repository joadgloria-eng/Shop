import { createBrowserRouter } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { HomePage } from "@/features/home/HomePage";
import { FinderPage } from "@/features/finder/FinderPage";
import { CatalogPage } from "@/features/catalog/CatalogPage";
import { ProductPage } from "@/features/product/ProductPage";
import { CartPage } from "@/features/cart/CartPage";
import { ShippingPage } from "@/features/checkout/ShippingPage";
import { PaymentPage } from "@/features/checkout/PaymentPage";
import { ConfirmationPage } from "@/features/orders/ConfirmationPage";
import { TrackingPage } from "@/features/orders/TrackingPage";
import { AccountPage } from "@/features/account/AccountPage";
import { LoginPage } from "@/features/auth/LoginPage";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/trouve-ma-paire", element: <FinderPage /> },
      { path: "/boutique", element: <CatalogPage /> },
      { path: "/produit/:slug", element: <ProductPage /> },
      { path: "/panier", element: <CartPage /> },
      { path: "/livraison", element: <ShippingPage /> },
      { path: "/paiement", element: <PaymentPage /> },
      { path: "/commande-confirmee/:orderId", element: <ConfirmationPage /> },
      { path: "/suivi-commande/:orderId", element: <TrackingPage /> },
      { path: "/compte", element: <AccountPage /> },
      { path: "/connexion", element: <LoginPage /> }
    ]
  }
]);
