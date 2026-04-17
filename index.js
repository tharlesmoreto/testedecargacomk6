import { group, sleep } from 'k6'
import { options } from './src/utils/options.js'
import { validateHostAvailability } from './src/utils/validations.js'
import { randomThink } from './src/libs/random.js'
import { config } from './src/settings/env.js'
import { cartPost } from './src/tests/v2-front/checkout/cart/cart_post.js'
import { loginPost } from './src/tests/v2-front/checkout/login/login_post.js'

export { options }

export function setup() {
  validateHostAvailability(config.apiBaseUrl)
}

export default function () {
  group('POST LOGIN API/V2/FRONT', () => {
    console.log('> Fazendo login')
    loginPost()
  })

  sleep(randomThink(2, 4))

  group('POST CART API/V2/FRONT', () => {
    console.log('> Adicionando o produto no carrinho')
    cartPost()
  })
}
