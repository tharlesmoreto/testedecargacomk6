/**
 * Cenário de Teste de Carga (Load Test)
 * Ideal para validar a performance sob carga esperada.
 * Aumenta gradualmente a carga e mantém por um período.
 * Consulte a documentação do k6 para mais detalhes sobre vus e estágios.
 * @see https://k6.io/docs/using-k6/scenarios/#stages
 */
export const loadTesting = [
  { duration: '5m', target: 200 }, // Ramp-up: durante 5 minutos a carga vai subir até 200 VUs
  { duration: '30m', target: 1000 }, // Atinge a carga esperada e mantém durante 30 minutos (ex: 1000 VUs)
  { duration: '5m', target: 0 } // Ramp-down: durante 5 minutos a carga vai diminuindo até 0 VUs
]

/**
 * Cenário de Teste de Estresse (Stress Test)
 * Busca o ponto de ruptura do sistema, aumentando a carga além do esperado.
 */
export const stressTesting = [
  { duration: '3m', target: 1000 }, // Carga esperada (base)
  { duration: '3m', target: 1200 }, // 20% acima do esperado
  { duration: '3m', target: 1500 }, // 50% acima do esperado
  { duration: '3m', target: 2000 }, // 100% acima do esperado (ou até falha)
  { duration: '2m', target: 0 } // Ramp-down
]

/**
 * Cenário de Teste de Pico (Spike Test)
 * Simula aumentos súbitos e drásticos de carga para testar a recuperação.
 */
export const spikeTesting = [
  { duration: '1m', target: 100 }, // Carga base
  { duration: '15s', target: 1000 }, // Pico súbito (ex: 10x carga base)
  { duration: '1m', target: 100 }, // Retorna à carga base
  { duration: '30s', target: 0 } // Ramp-down
]

/**
 * Cenário de Teste de Imersão/Durabilidade (Soak Test)
 * Avalia a estabilidade do sistema sob carga constante por um longo período.
 */
export const soakTesting = [
  { duration: '10m', target: 600 }, // Ramp-up para carga estável
  { duration: '8h', target: 600 }, // Mantém carga por 8 horas
  { duration: '10m', target: 0 } // Ramp-down
]

/**
 * Configuração dos estágios de teste de carga K6 para testes de fumaça.
 * Cada estágio define a duração e o número alvo de usuários virtuais.
 */
export const smokeTesting = [{ duration: '1m', target: 1 }]
