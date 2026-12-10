'use strict'

process.env.DEBUG = 'keyv-offline'

const Keyv = require('@keyvhq/core')
const test = require('ava')

const keyvOffline = require('../src')

const errorThatCannotBeSerialized = () => {
  const cause = {}
  Object.defineProperty(cause, 'pipe', {
    get () {
      throw new Error('unreadable')
    }
  })
  return new Error('store failed', { cause })
}

const errorThatCannotBeLogged = () => new Error('store failed', { cause: { toString: null } })

for (const [name, createError] of [
  ['serialized', errorThatCannotBeSerialized],
  ['logged', errorThatCannotBeLogged]
]) {
  test(`.get and .set fall back when the store error cannot be ${name}`, async t => {
    const failingStore = {
      get: () => Promise.reject(createError()),
      set: () => Promise.reject(createError())
    }
    const keyv = keyvOffline(new Keyv({ store: failingStore }))
    t.is(await keyv.get('foo'), undefined)
    t.is(await keyv.set('foo', 'bar'), false)
  })
}
