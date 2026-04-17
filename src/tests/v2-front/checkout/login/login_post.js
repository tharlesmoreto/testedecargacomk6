import http from 'k6/http'
import { validateStatus } from '../../../../utils/validations.js' 
import { rotasCheckout } from '../../../../utils/endpoints.js'
import { headers } from '../../../../utils/headers.js'
import { login } from '../../../../utils/payloads.js'

/**
 * Envia uma requisição POST para o endpoint de login com as credenciais de um usuário selecionado aleatoriamente.
 *
 * Seleciona um objeto de login aleatório do array `login`, converte-o em string e o envia como corpo da requisição.
 * Valida se o status da resposta é 200.
 *
 * @function
 * @returns {void}
 */

const header = headers
const url = rotasCheckout.login

export function loginPost() {
  const body = JSON.stringify(login[Math.floor(Math.random() * login.length)])

  const response = http.post(url, body, header)

  validateStatus(response, 200) 
}
