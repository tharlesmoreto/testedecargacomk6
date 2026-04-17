/**
 * Gera um inteiro aleatório entre os valores mínimo e máximo especificados, inclusive.
 *
 * @param {number} min - O valor inteiro mínimo (inclusive).
 * @param {number} max - O valor inteiro máximo (inclusive).
 * @returns {number} Um número inteiro aleatório entre mínimo e máximo.
 */
export function randomThink(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min)
}

/**
 * Gera um endereço de e-mail aleatório ao adicionar um identificador único ao nome de usuário.
 *
 * @param {string} username - O nome de usuário base a ser usado no endereço de e-mail.
 * @param {string} domain - O domínio a ser usado no endereço de e-mail (ex.: "teste.qa.uappi.com") não precisa colocar o @.
 * @returns {string} O endereço de e-mail aleatório gerado.
 */
export function randomEmail(username, domain) {
  const id = crypto.randomUUID().substring(24)
  const email = `${username}-${id}@${domain}`

  console.log(email)
  return email
}
