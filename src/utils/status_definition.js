import { SharedArray } from 'k6/data'


/**
 * Carrega e processa o arquivo JSON contendo os mapeamentos de códigos HTTP.
 * Utiliza SharedArray para garantir que o carregamento ocorra apenas uma vez por VU,
 * melhorando o desempenho em testes de carga.
 */
const statusCodeJSON = new SharedArray('status codes', function () {
  return JSON.parse(open('../resources/status_code_messages.json'))
})

/**
 * Constrói um objeto de mapeamento onde cada código de status HTTP
 * aponta para seu respectivo ícone e mensagem descritiva.
 * @example
 * {
 *   200: { icon: '✅', message: 'OK' },
 *   404: { icon: '❌', message: 'Not Found' },
 *   ...
 * }
 */
export const statusDefinitions = statusCodeJSON.reduce((map, json) => {
  map[json.status] = { icon: json.icon, message: json.message }
  return map
}, {})
