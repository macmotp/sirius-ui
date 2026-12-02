const storefront = { hash: '#storefront', title: 'Storefront' }

export const reviewsHash = '#templates/product-overview-reviews'
export const reviewsId = 'product-overview-reviews'
export const overviewId = 'templates/product-overview'
export const overviewHash = `#${overviewId}`
export const productListsId = 'templates/product-lists'
export const productListsHash = `#${productListsId}`
export const categoryPreviewId = 'templates/category-preview'
export const categoryPreviewHash = `#${categoryPreviewId}`
export const shoppingCartId = 'templates/shopping-cart'
export const shoppingCartHash = `#${shoppingCartId}`
export const categoryFiltersId = 'templates/category-filters'
export const categoryFiltersHash = `#${categoryFiltersId}`
export const productQuickviewId = 'templates/product-quickview'
export const productQuickviewHash = `#${productQuickviewId}`
export const productFeaturesId = 'templates/product-features'
export const productFeaturesHash = `#${productFeaturesId}`
export const promoSectionsId = 'templates/promo-sections'
export const promoSectionsHash = `#${promoSectionsId}`
export const incentivesId = 'templates/incentives'
export const incentivesHash = `#${incentivesId}`
export const storeNavigationId = 'templates/store-navigation'
export const storeNavigationHash = `#${storeNavigationId}`
export const cartHash = '#cart'
export const checkoutHash = '#checkout'
export const storefrontHash = storefront.hash
export const categoryHash = '#category'
export const productHash = '#product'
export const productReviewsHash = '#product/daypack/reviews'
export const productReviewsId = 'daypack-reviews'
export const orderDetailsHash = '#order-details'
export const orderHistoryHash = '#order-history'
export const orderDetailsId = 'templates/order-details'
export const orderTemplatesHash = `#${orderDetailsId}`
export const orderHistoryId = 'templates/order-history'
export const orderHistoryTemplateHash = `#${orderHistoryId}`

const categoryRoute = { hash: categoryHash, title: 'Shop all gear' }
const categoryPrefix = `${categoryRoute.hash}/`
const productRoute = { hash: productHash, title: 'Product' }
const productPrefix = `${productHash}/`
const orderDetailsRoute = { hash: orderDetailsHash, title: 'Order Details' }
const orderDetailsPrefix = `${orderDetailsHash}/`

export function orderDetailsHref(orderNumber: string) {
  return `${orderDetailsPrefix}${encodeURIComponent(orderNumber)}`
}

export function categoryHref(id: string) {
  return `${categoryPrefix}${id}`
}

export function productHref(id: string) {
  return `${productPrefix}${id}`
}

export function resolveProductId(hash: string) {
  if (hash === productHash || hash === productReviewsHash) return 'daypack'
  return hash.startsWith(productPrefix) ? hash.slice(productPrefix.length) : undefined
}

const templateSections = new Map([
  [reviewsHash, reviewsId],
  [overviewHash, overviewId],
  [productListsHash, productListsId],
  [categoryPreviewHash, categoryPreviewId],
  [shoppingCartHash, shoppingCartId],
  [categoryFiltersHash, categoryFiltersId],
  [productQuickviewHash, productQuickviewId],
  [productFeaturesHash, productFeaturesId],
  [promoSectionsHash, promoSectionsId],
  [incentivesHash, incentivesId],
  [storeNavigationHash, storeNavigationId],
  [orderTemplatesHash, orderDetailsId],
  [orderHistoryTemplateHash, orderHistoryId],
])

export function resolveSection(hash: string) {
  return hash === productReviewsHash ? productReviewsId : templateSections.get(hash)
}

export const routes = [
  storefront,
  productRoute,
  categoryRoute,
  { hash: cartHash, title: 'Shopping Cart' },
  { hash: checkoutHash, title: 'Checkout' },
  orderDetailsRoute,
  { hash: orderHistoryHash, title: 'Order History' },
  { hash: '#templates', title: 'Templates' },
]

export function resolveRoute(hash: string) {
  if (hash.startsWith(categoryPrefix)) return categoryRoute
  if (hash.startsWith(productPrefix)) return productRoute
  if (hash.startsWith(orderDetailsPrefix)) return orderDetailsRoute

  const pageHash = templateSections.has(hash) ? '#templates' : hash
  return routes.find(route => route.hash === pageHash) ?? storefront
}
