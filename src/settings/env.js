// import k6
import { SharedArray } from 'k6/data'



const envJSON = new SharedArray('config', () => {
  return [JSON.parse(open('../../env.json'))]
})[0]

export const config = {
  apiBaseUrl: envJSON.BASE_URL,
  tokenBearer: envJSON.TOKEN_BEARER,
  appToken: envJSON.APP_TOKEN
}
