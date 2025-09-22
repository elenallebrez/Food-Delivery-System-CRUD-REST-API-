import { get } from './helpers/ApiRequestsHelper'

function getProductCategories () {
  return get('productCategories')
}

function getTopProducts () {
  return get('products/popular')
}

function get3MorePopularProducts () {
  return get('/products/popular')
}

function getDetailP (id) {
  return get(`products/${id}`)
}

export { getProductCategories, getTopProducts, get3MorePopularProducts, getDetailP  }
