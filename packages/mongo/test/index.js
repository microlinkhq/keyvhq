'use strict'

const keyvTestSuite = require('@keyvhq/test-suite')
const Keyv = require('@keyvhq/core')
const test = require('ava')

const KeyvMongo = require('..')

const mongoURL = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017'
const store = () => new KeyvMongo(mongoURL)
keyvTestSuite(test, Keyv, store)

test('Collection option merges into default options', t => {
  const store = new KeyvMongo({ collection: 'foo' })
  t.deepEqual(store.options, {
    url: 'mongodb://127.0.0.1:27017',
    collection: 'foo'
  })
})

test('Collection option merges into default options if URL is passed', t => {
  const store = new KeyvMongo(mongoURL, { collection: 'foo' })
  t.deepEqual(store.options, {
    url: mongoURL,
    collection: 'foo'
  })
})

test('`uri` option connects like `url`', async t => {
  const keyv = new Keyv({ store: new KeyvMongo({ uri: mongoURL }) })
  await keyv.set('uri-option', 'value')
  t.is(await keyv.get('uri-option'), 'value')
})

test('`db` option selects the database', async t => {
  const store = new KeyvMongo(mongoURL, { db: 'keyv-db-option' })
  await store.connect
  t.is(store.db.databaseName, 'keyv-db-option')
})
