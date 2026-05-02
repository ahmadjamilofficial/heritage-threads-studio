/* eslint-disable */

// @ts-nocheck

// noinspection JSUnusedGlobalSymbols

import { Route as rootRouteImport } from './routes/__root'
import { Route as AboutRouteImport } from './routes/about'
import { Route as AccountRouteImport } from './routes/account'
import { Route as AdminArticlesRouteImport } from './routes/admin.articles'
import { Route as AdminCollectionsRouteImport } from './routes/admin.collections'
import { Route as AdminOrdersRouteImport } from './routes/admin.orders'
import { Route as AdminProductsRouteImport } from './routes/admin.products'
import { Route as AdminSalesRouteImport } from './routes/admin.sales'
import { Route as AuthRouteImport } from './routes/auth'
import { Route as BespokeRouteImport } from './routes/bespoke'
import { Route as CartRouteImport } from './routes/cart'
import { Route as CheckoutRouteImport } from './routes/checkout'
import { Route as JournalRouteImport } from './routes/journal'
import { Route as ProductSlugRouteImport } from './routes/product.$slug'
import { Route as AdminRouteImport } from './routes/admin'
import { Route as PrivacyRouteImport } from './routes/privacy'
import { Route as ReturnsRouteImport } from './routes/returns'
import { Route as ShippingRouteImport } from './routes/shipping'
import { Route as ShopRouteImport } from './routes/shop'
import { Route as SizingRouteImport } from './routes/sizing'
import { Route as StoresRouteImport } from './routes/stores'
import { Route as TermsRouteImport } from './routes/terms'
import { Route as TrackRouteImport } from './routes/track'
import { Route as IndexRouteImport } from './routes/index'

const AboutRoute = AboutRouteImport.update({
  id: '/about',
  path: '/about',
  getParentRoute: () => rootRouteImport,
} as any)
const AccountRoute = AccountRouteImport.update({
  id: '/account',
  path: '/account',
  getParentRoute: () => rootRouteImport,
} as any)
const AuthRoute = AuthRouteImport.update({
  id: '/auth',
  path: '/auth',
  getParentRoute: () => rootRouteImport,
} as any)
const BespokeRoute = BespokeRouteImport.update({
  id: '/bespoke',
  path: '/bespoke',
  getParentRoute: () => rootRouteImport,
} as any)
const CartRoute = CartRouteImport.update({
  id: '/cart',
  path: '/cart',
  getParentRoute: () => rootRouteImport,
} as any)
const CheckoutRoute = CheckoutRouteImport.update({
  id: '/checkout',
  path: '/checkout',
  getParentRoute: () => rootRouteImport,
} as any)
const JournalRoute = JournalRouteImport.update({
  id: '/journal',
  path: '/journal',
  getParentRoute: () => rootRouteImport,
} as any)
const ProductSlugRoute = ProductSlugRouteImport.update({
  id: '/product/$slug',
  path: '/product/$slug',
  getParentRoute: () => rootRouteImport,
} as any)
const AdminRoute = AdminRouteImport.update({
  id: '/admin',
  path: '/admin',
  getParentRoute: () => rootRouteImport,
} as any)
const PrivacyRoute = PrivacyRouteImport.update({
  id: '/privacy',
  path: '/privacy',
  getParentRoute: () => rootRouteImport,
} as any)
const ReturnsRoute = ReturnsRouteImport.update({
  id: '/returns',
  path: '/returns',
  getParentRoute: () => rootRouteImport,
} as any)
const ShippingRoute = ShippingRouteImport.update({
  id: '/shipping',
  path: '/shipping',
  getParentRoute: () => rootRouteImport,
} as any)
const ShopRoute = ShopRouteImport.update({
  id: '/shop',
  path: '/shop',
  getParentRoute: () => rootRouteImport,
} as any)
const SizingRoute = SizingRouteImport.update({
  id: '/sizing',
  path: '/sizing',
  getParentRoute: () => rootRouteImport,
} as any)
const StoresRoute = StoresRouteImport.update({
  id: '/stores',
  path: '/stores',
  getParentRoute: () => rootRouteImport,
} as any)
const TermsRoute = TermsRouteImport.update({
  id: '/terms',
  path: '/terms',
  getParentRoute: () => rootRouteImport,
} as any)
const TrackRoute = TrackRouteImport.update({
  id: '/track',
  path: '/track',
  getParentRoute: () => rootRouteImport,
} as any)
const IndexRoute = IndexRouteImport.update({
  id: '/',
  path: '/',
  getParentRoute: () => rootRouteImport,
} as any)

const AdminCollectionsRoute = AdminCollectionsRouteImport.update({
  id: '/collections',
  path: '/collections',
  getParentRoute: () => AdminRoute,
} as any)
const AdminProductsRoute = AdminProductsRouteImport.update({
  id: '/products',
  path: '/products',
  getParentRoute: () => AdminRoute,
} as any)
const AdminOrdersRoute = AdminOrdersRouteImport.update({
  id: '/orders',
  path: '/orders',
  getParentRoute: () => AdminRoute,
} as any)
const AdminSalesRoute = AdminSalesRouteImport.update({
  id: '/sales',
  path: '/sales',
  getParentRoute: () => AdminRoute,
} as any)
const AdminArticlesRoute = AdminArticlesRouteImport.update({
  id: '/articles',
  path: '/articles',
  getParentRoute: () => AdminRoute,
} as any)

const AdminRouteChildren = {
  AdminCollectionsRoute: AdminCollectionsRoute,
  AdminProductsRoute: AdminProductsRoute,
  AdminOrdersRoute: AdminOrdersRoute,
  AdminSalesRoute: AdminSalesRoute,
  AdminArticlesRoute: AdminArticlesRoute,
}

const AdminRouteWithChildren = AdminRoute._addFileChildren(AdminRouteChildren)

export interface FileRoutesByFullPath {
  '/': typeof IndexRoute
  '/about': typeof AboutRoute
  '/account': typeof AccountRoute
  '/admin': typeof AdminRouteWithChildren
  '/admin/articles': typeof AdminArticlesRoute
  '/admin/collections': typeof AdminCollectionsRoute
  '/admin/orders': typeof AdminOrdersRoute
  '/admin/products': typeof AdminProductsRoute
  '/admin/sales': typeof AdminSalesRoute
  '/auth': typeof AuthRoute
  '/bespoke': typeof BespokeRoute
  '/cart': typeof CartRoute
  '/checkout': typeof CheckoutRoute
  '/journal': typeof JournalRoute
  '/privacy': typeof PrivacyRoute
  '/product/$slug': typeof ProductSlugRoute
  '/returns': typeof ReturnsRoute
  '/shipping': typeof ShippingRoute
  '/shop': typeof ShopRoute
  '/sizing': typeof SizingRoute
  '/stores': typeof StoresRoute
  '/terms': typeof TermsRoute
  '/track': typeof TrackRoute
}
export interface FileRoutesByTo extends FileRoutesByFullPath {}
export interface FileRoutesById {
  __root__: typeof rootRouteImport
  '/': typeof IndexRoute
  '/about': typeof AboutRoute
  '/account': typeof AccountRoute
  '/admin': typeof AdminRouteWithChildren
  '/admin/articles': typeof AdminArticlesRoute
  '/admin/collections': typeof AdminCollectionsRoute
  '/admin/orders': typeof AdminOrdersRoute
  '/admin/products': typeof AdminProductsRoute
  '/admin/sales': typeof AdminSalesRoute
  '/auth': typeof AuthRoute
  '/bespoke': typeof BespokeRoute
  '/cart': typeof CartRoute
  '/checkout': typeof CheckoutRoute
  '/journal': typeof JournalRoute
  '/privacy': typeof PrivacyRoute
  '/product/$slug': typeof ProductSlugRoute
  '/returns': typeof ReturnsRoute
  '/shipping': typeof ShippingRoute
  '/shop': typeof ShopRoute
  '/sizing': typeof SizingRoute
  '/stores': typeof StoresRoute
  '/terms': typeof TermsRoute
  '/track': typeof TrackRoute
}
export interface FileRouteTypes {
  fileRoutesByFullPath: FileRoutesByFullPath
  fullPaths:
    | '/'
    | '/about'
    | '/account'
    | '/admin'
    | '/admin/articles'
    | '/admin/collections'
    | '/admin/orders'
    | '/admin/products'
    | '/admin/sales'
    | '/auth'
    | '/bespoke'
    | '/cart'
    | '/checkout'
    | '/journal'
    | '/privacy'
    | '/product/$slug'
    | '/returns'
    | '/shipping'
    | '/shop'
    | '/sizing'
    | '/stores'
    | '/terms'
    | '/track'
  fileRoutesByTo: FileRoutesByTo
  to: keyof FileRoutesByTo
  id:
    | '__root__'
    | '/'
    | '/about'
    | '/account'
    | '/admin'
    | '/admin/articles'
    | '/admin/collections'
    | '/admin/orders'
    | '/admin/products'
    | '/admin/sales'
    | '/auth'
    | '/bespoke'
    | '/cart'
    | '/checkout'
    | '/journal'
    | '/privacy'
    | '/product/$slug'
    | '/returns'
    | '/shipping'
    | '/shop'
    | '/sizing'
    | '/stores'
    | '/terms'
    | '/track'
  fileRoutesById: FileRoutesById
}
export interface RootRouteChildren {
  IndexRoute: typeof IndexRoute
  AboutRoute: typeof AboutRoute
  AccountRoute: typeof AccountRoute
  AdminRoute: typeof AdminRouteWithChildren
  AuthRoute: typeof AuthRoute
  BespokeRoute: typeof BespokeRoute
  CartRoute: typeof CartRoute
  CheckoutRoute: typeof CheckoutRoute
  JournalRoute: typeof JournalRoute
  PrivacyRoute: typeof PrivacyRoute
  ProductSlugRoute: typeof ProductSlugRoute
  ReturnsRoute: typeof ReturnsRoute
  ShippingRoute: typeof ShippingRoute
  ShopRoute: typeof ShopRoute
  SizingRoute: typeof SizingRoute
  StoresRoute: typeof StoresRoute
  TermsRoute: typeof TermsRoute
  TrackRoute: typeof TrackRoute
}

declare module '@tanstack/react-router' {
  interface FileRoutesByPath {
    '/': { id: '/'; path: '/'; fullPath: '/'; preLoaderRoute: typeof IndexRouteImport; parentRoute: typeof rootRouteImport }
    '/about': { id: '/about'; path: '/about'; fullPath: '/about'; preLoaderRoute: typeof AboutRouteImport; parentRoute: typeof rootRouteImport }
    '/account': { id: '/account'; path: '/account'; fullPath: '/account'; preLoaderRoute: typeof AccountRouteImport; parentRoute: typeof rootRouteImport }
    '/admin': { id: '/admin'; path: '/admin'; fullPath: '/admin'; preLoaderRoute: typeof AdminRouteImport; parentRoute: typeof rootRouteImport }
    '/admin/articles': { id: '/admin/articles'; path: '/articles'; fullPath: '/admin/articles'; preLoaderRoute: typeof AdminArticlesRouteImport; parentRoute: typeof AdminRouteImport }
    '/admin/collections': { id: '/admin/collections'; path: '/collections'; fullPath: '/admin/collections'; preLoaderRoute: typeof AdminCollectionsRouteImport; parentRoute: typeof AdminRouteImport }
    '/admin/orders': { id: '/admin/orders'; path: '/orders'; fullPath: '/admin/orders'; preLoaderRoute: typeof AdminOrdersRouteImport; parentRoute: typeof AdminRouteImport }
    '/admin/products': { id: '/admin/products'; path: '/products'; fullPath: '/admin/products'; preLoaderRoute: typeof AdminProductsRouteImport; parentRoute: typeof AdminRouteImport }
    '/admin/sales': { id: '/admin/sales'; path: '/sales'; fullPath: '/admin/sales'; preLoaderRoute: typeof AdminSalesRouteImport; parentRoute: typeof AdminRouteImport }
    '/auth': { id: '/auth'; path: '/auth'; fullPath: '/auth'; preLoaderRoute: typeof AuthRouteImport; parentRoute: typeof rootRouteImport }
    '/bespoke': { id: '/bespoke'; path: '/bespoke'; fullPath: '/bespoke'; preLoaderRoute: typeof BespokeRouteImport; parentRoute: typeof rootRouteImport }
    '/cart': { id: '/cart'; path: '/cart'; fullPath: '/cart'; preLoaderRoute: typeof CartRouteImport; parentRoute: typeof rootRouteImport }
    '/checkout': { id: '/checkout'; path: '/checkout'; fullPath: '/checkout'; preLoaderRoute: typeof CheckoutRouteImport; parentRoute: typeof rootRouteImport }
    '/journal': { id: '/journal'; path: '/journal'; fullPath: '/journal'; preLoaderRoute: typeof JournalRouteImport; parentRoute: typeof rootRouteImport }
    '/privacy': { id: '/privacy'; path: '/privacy'; fullPath: '/privacy'; preLoaderRoute: typeof PrivacyRouteImport; parentRoute: typeof rootRouteImport }
    '/product/$slug': { id: '/product/$slug'; path: '/product/$slug'; fullPath: '/product/$slug'; preLoaderRoute: typeof ProductSlugRouteImport; parentRoute: typeof rootRouteImport }
    '/returns': { id: '/returns'; path: '/returns'; fullPath: '/returns'; preLoaderRoute: typeof ReturnsRouteImport; parentRoute: typeof rootRouteImport }
    '/shipping': { id: '/shipping'; path: '/shipping'; fullPath: '/shipping'; preLoaderRoute: typeof ShippingRouteImport; parentRoute: typeof rootRouteImport }
    '/shop': { id: '/shop'; path: '/shop'; fullPath: '/shop'; preLoaderRoute: typeof ShopRouteImport; parentRoute: typeof rootRouteImport }
    '/sizing': { id: '/sizing'; path: '/sizing'; fullPath: '/sizing'; preLoaderRoute: typeof SizingRouteImport; parentRoute: typeof rootRouteImport }
    '/stores': { id: '/stores'; path: '/stores'; fullPath: '/stores'; preLoaderRoute: typeof StoresRouteImport; parentRoute: typeof rootRouteImport }
    '/terms': { id: '/terms'; path: '/terms'; fullPath: '/terms'; preLoaderRoute: typeof TermsRouteImport; parentRoute: typeof rootRouteImport }
    '/track': { id: '/track'; path: '/track'; fullPath: '/track'; preLoaderRoute: typeof TrackRouteImport; parentRoute: typeof rootRouteImport }
  }
}

const rootRouteChildren: RootRouteChildren = {
  IndexRoute,
  AboutRoute,
  AccountRoute,
  AdminRoute: AdminRouteWithChildren,
  AuthRoute,
  BespokeRoute,
  CartRoute,
  CheckoutRoute,
  JournalRoute,
  PrivacyRoute,
  ProductSlugRoute,
  ReturnsRoute,
  ShippingRoute,
  ShopRoute,
  SizingRoute,
  StoresRoute,
  TermsRoute,
  TrackRoute,
}

export const routeTree = rootRouteImport
  ._addFileChildren(rootRouteChildren)
  ._addFileTypes<FileRouteTypes>()
