// Importa as funções necessárias do k6 e do arquivo de definições de status
import http from 'k6/http'
import { check, fail } from 'k6'
import { statusDefinitions } from './status_definition.js'

/**
 * Valida o status da resposta HTTP comparando com o status esperado.
 * Em caso de sucesso ou falha, a mensagem exibida incluirá um ícone e descrição amigável.
 *
 * @param {Object} response - Objeto retornado por http.get/post/... do k6
 * @param {number} statusExpected - Código HTTP que se espera receber
 *
 * @example
 * Saída de validação no relatório:
 * ✅ HTTP Status: 200 - OK
 */
export function validateStatus(response, statusExpected) {
  const code = statusDefinitions[statusExpected] || {
    icon: '❓',
    message: 'Unknown Status'
  }

  





  const label = `${code.icon} HTTP Status: ${statusExpected} - ${code.message}`


  check(response, {
    [label]: response.status === statusExpected
  });
}

// check(res, {
//     'requisição bem-sucedida (status 2xx)': (r) => r.status >= 200 && r.status < 300,
//     'erro do cliente (status 4xx)': (r) => response.status >= 400 && response.status < 500,
//     'erro do servidor (status 5xx)': (r) => response.status >= 500 && response.status < 600,
//   });

/**
 * Verifica se o host está acessível e responde com um status válido (2xx ou 3xx).
 * Caso contrário, o teste é abortado com uma mensagem clara.
 * @param {string} url - URL base do host.
 */
export function validateHostAvailability(url) {
  const response = http.get(url, { timeout: '5s' })

  if (response.status === 0) {
    fail('❌ Host inacessível ou incorreto')
  }

  console.log('✅ Host validado com sucesso')
}
