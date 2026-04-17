/**
 * Definição de thresholds para monitoramento de performance
 * São valores de referência para garantir a qualidade do sistema sob teste.
 * Ajuste valores conforme o julgar necessário.
 * Consulte a documentação do k6 para mais detalhes sobre thresholds.
 * @see https://k6.io/docs/using-k6/thresholds/
 */
export const thresholdsExemplo = {
  // Tempo de requisição geral (ms)
  http_req_duration: [
    'p(50)<100', // 50% das requisições abaixo de 100ms

    'p(90)<200', // 90% das requisições abaixo de 200ms

    'p(99)<500' // 99% das requisições abaixo de 500ms
  ],

  // Taxa de requisições com falha (status >= 400)
  http_req_failed: [
    'rate<0.01' // Máximo de 1% de falhas
  ],

  // Check de sucesso definido em utilitário de checks
  checks: [
    'rate>0.95' // Ao menos 95% dos checks devem passar
  ],

  // Tempo de iteração completo (pode refletir setup + teardown)
  iteration_duration: [
    'p(95)<300' // 95% das iterações abaixo de 300ms
  ],

  // Tempo de conexão TCP (ms)
  http_req_connecting: [
    'p(99)<50' // 99% abaixo de 50ms
  ],

  // Tempo para receber primeiro byte (ms)
  http_req_waiting: [
    'p(99)<150' // 99% abaixo de 150ms
  ]
}

export const thresholdsTestDev = {
  checks: ['rate > 0.95'], // Ao menos 95% dos checks devem passar
  http_req_failed: ['rate < 0.01'], // 1% das requisições podem falhar
  http_req_duration: ['p(95) < 10000'] // 95% das requisições devem responder em até 10s
}
