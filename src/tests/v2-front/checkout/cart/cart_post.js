// import do k6
import http from 'k6/http'
import { validateStatus } from '../../../../utils/validations.js'
import { headers } from '../../../../utils/headers.js'
import { rotasCheckout } from '../../../../utils/endpoints.js'
import { cart } from '../../../../utils/payloads.js'

/**
 * Envia uma requisição POST para adicionar um item aleatório do array `cart` ao endpoint do carrinho.
 *
 * Seleciona um item aleatório do carrinho, converte-o em string e o publica na URL especificada com os cabeçalhos fornecidos.
 * Valida se o status da resposta é 200.
 *
 * @function
 * @returns {void}
 */

const header = headers
const url = rotasCheckout.cart

export function cartPost() {
  const body = JSON.stringify(cart[Math.floor(Math.random() * cart.length)])

  const response = http.post(url, body, header)

  validateStatus(response, 200)
}
