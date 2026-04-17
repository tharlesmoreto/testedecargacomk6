import { config } from '../settings/env.js'

/**
 * Retorna o objeto de headers (Content-Type + cache-control + App-Token).
 * @returns {{ "Content-Type": string, "cache-control": string, "App-Token": string }}
 */

export const headers = {
  'headers': {
    'Content-Type': 'application/json',
    'cache-control': 'no-cache',
    'App-Token': config.appToken,
  },
}
