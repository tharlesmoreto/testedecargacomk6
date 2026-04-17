import { config } from '../settings/env.js'



export const rotasCheckout = {
  cart: `${config.apiBaseUrl}/v2/front/checkout/cart`,
  login: `${config.apiBaseUrl}/v2/front/checkout/login`,
}

export const rotasClientes = {
  cadastrarCliente: `${config.apiBaseUrl}/v2/customers-v2`
}




