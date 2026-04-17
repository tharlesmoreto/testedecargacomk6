import { SharedArray } from 'k6/data'

export const login = new SharedArray('login', function () {
  return JSON.parse(open('../resources/payload_login.json'))
})

export const cart = new SharedArray('cart', function () {
  return JSON.parse(open('../resources/payload_cart.json'))
})