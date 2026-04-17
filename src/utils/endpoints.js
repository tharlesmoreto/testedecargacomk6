import { config } from '../settings/env.js'



export const rotasCheckout = {
  cart: `${config.apiBaseUrl}/v2/checkout/cart`,
  login: `${config.apiBaseUrl}/v2/checkout/login`,
}

export const rotasClientes = {
  cadastrarCliente: `${config.apiBaseUrl}/v2/customers-v2`
}




