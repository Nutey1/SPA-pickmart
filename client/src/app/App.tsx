import * as Sentry from '@sentry/react'
import '@mantine/core/styles.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from '@/widgets/Header/Header';
import { lazy, Suspense, useEffect } from 'react';
import LoadingProductPage from '@/shared/ui/LoadingLazy/LoadingProductPage';
import { NotificationComponent } from '@/widgets/Notification/Notification';
import LoadingThreeBlock from '@/shared/ui/LoadingLazy/LoadingThreeBlock';
import AcceptPage from '@/pages/AcceptPage';
import ErrorBlock from '@/shared/ui/ErrorBlock/ErrorBlock';
import MainPage from '@/pages/MainPage';
import ProductsPage from '@/pages/ProductsPage';
import AuthPage from '@/pages/AuthPage';
import { useAuth } from '@/entities/auth';
import PrivateRouter from '@/features/auth/ui/PrivateRouter/PrivateRouter';

const ProductPage = lazy(() => import(/* vitePreload: true*/ '../pages/ProductPage'));
const ProfilePage = lazy(() => import(/* vitePreload: true*/ '../pages/ProfilPage'))
const SettingsPage = lazy(() => import(/* vitePrefetch: true*/ '../pages/SettingPage'))
const OrderPage = lazy(() => import(/* vitePrefetch: true*/ '../pages/OrderPage'))
const BasketPage = lazy(() => import(/* vitePrefetch: true*/ '../pages/BasketPage'))
const DevicePage = lazy(() => import(/* vitePrefetch: true*/ '../pages/DevicePage'))
const ChatPage = lazy(() => import(/* vitePrefetch: true*/ '../pages/ChatPage'))
const SellerPage = (lazy(() => import(/* vitePreload: true*/ '../pages/SellerPage')))
const SellerProductsPage = (lazy(() => import(/* vitePrefetch: true*/ '../pages/SellerProductsPage')))
const SellerOrderPage = (lazy(() => import(/* vitePrefetch: true*/ '../pages/SellerOrderPage')))
const SellerChatPage = (lazy(() => import(/* vitePrefetch: true*/ '../pages/SellerChatPage')))
const AdminPage = (lazy(() => import(/* vitePreload: true*/ '../pages/AdminPage')))
const AdminUserPage = (lazy(() => import(/* vitePrefetch: true*/ '../pages/AdminUserPage')))
const AdminProductPage = (lazy(() => import(/* vitePrefetch: true*/ '../pages/AdminProductPage')))
const AdminChatPage = (lazy(() => import(/* vitePrefetch: true*/ '../pages/AdminChatPage')))

function App() {
  const { checkAuth, user } = useAuth();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  

  return (
    <Sentry.ErrorBoundary fallback={<ErrorBlock/>}>
      <BrowserRouter>
        <Header />
        <NotificationComponent />
        <Routes>
          <Route path="" element={<MainPage />} />
          <Route path="/product" element={<ProductsPage />} />
          <Route path="/accept/:token" element={<AcceptPage />} />
          <Route
            path="/product/:id"
            element={
              <Suspense fallback={<LoadingProductPage />}>
                <ProductPage />
              </Suspense>
            }
          />
          {!user.isAuth && (
            <>
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/register" element={<AuthPage />} />
            </>
          )}

          <Route path="/profile" element={<PrivateRouter roles={null} />}>
            <Route element={<Suspense fallback={<LoadingThreeBlock/>}><ProfilePage /></Suspense>}>
              <Route index element={<Suspense fallback={<LoadingThreeBlock/>}><ProfilePage /></Suspense>} />
              <Route path="settings" element={<Suspense fallback={<LoadingThreeBlock/>}><SettingsPage /></Suspense>} />
              <Route path="order" element={<Suspense fallback={<LoadingThreeBlock/>}><OrderPage /></Suspense>} />
              <Route path="basket" element={<Suspense fallback={<LoadingThreeBlock/>}><BasketPage /></Suspense>} />
              <Route path="devices" element={<Suspense fallback={<LoadingThreeBlock/>}><DevicePage /></Suspense>} />
              <Route path="chat" element={<Suspense fallback={<LoadingThreeBlock/>}><ChatPage /></Suspense>} />
            </Route>
          </Route>

          <Route path="/seller" element={<PrivateRouter roles={['SELLER', 'ADMIN']} />}>
            <Route element={<Suspense fallback={<LoadingThreeBlock/>}><SellerPage /></Suspense>}>
              <Route index element={<Suspense fallback={<LoadingThreeBlock/>}><SellerPage /></Suspense>} />
              <Route path="product" element={<Suspense fallback={<LoadingThreeBlock/>}><SellerProductsPage /></Suspense>} />
              <Route path="order" element={<Suspense fallback={<LoadingThreeBlock/>}><SellerOrderPage /></Suspense>} />
              <Route path="chat" element={<Suspense fallback={<LoadingThreeBlock/>}><SellerChatPage /></Suspense>} />
            </Route>
          </Route>

          <Route path="/admin" element={<PrivateRouter roles={['ADMIN']} />}>
            <Route element={<Suspense fallback={<LoadingThreeBlock/>}><AdminPage /></Suspense>}>
              <Route index element={<Suspense fallback={<LoadingThreeBlock/>}><AdminPage /></Suspense>} />
              <Route path="user" element={<Suspense fallback={<LoadingThreeBlock/>}><AdminUserPage /></Suspense>} />
              <Route path="product" element={<Suspense fallback={<LoadingThreeBlock/>}><AdminProductPage /></Suspense>} />
              <Route path="chat" element={<Suspense fallback={<LoadingThreeBlock/>}><AdminChatPage /></Suspense>} />
            </Route>
          </Route>

          <Route path="*" element={<ErrorBlock />} />
        </Routes>
      </BrowserRouter>
    </Sentry.ErrorBoundary>
  );
}

export default App;
