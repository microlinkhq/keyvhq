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

const urlWithDatabase = (database, url = mongoURL) =>
  url.replace(/^([^/]+\/\/[^/?]+)\/?[^?]*/, `$1/${database}`)

const selectedDatabase = async (...args) => {
  const store = new KeyvMongo(...args)
  await store.connect
  return store.db.databaseName
}

test('database is replaced in a multi-host connection string', t => {
  t.is(
    urlWithDatabase('db', 'mongodb://u:p@a:1,b:2/old?replicaSet=rs'),
    'mongodb://u:p@a:1,b:2/db?replicaSet=rs'
  )
  t.is(
    urlWithDatabase('db', 'mongodb://a:1,b:2?replicaSet=rs'),
    'mongodb://a:1,b:2/db?replicaSet=rs'
  )
})

test('`url` option connects', async t => {
  const url = urlWithDatabase('keyv-url-option')
  t.is(await selectedDatabase({ url }), 'keyv-url-option')
  t.is(await selectedDatabase(mongoURL, { url }), 'keyv-url-option')
})

test('`uri` option connects like `url`', async t => {
  const uri = urlWithDatabase('keyv-uri-option')
  t.is(await selectedDatabase({ uri }), 'keyv-uri-option')
  t.is(await selectedDatabase(mongoURL, { uri }), 'keyv-uri-option')
})

test('`url` option takes precedence over `uri`', async t => {
  const url = urlWithDatabase('keyv-url-option')
  const uri = urlWithDatabase('keyv-uri-option')
  t.is(await selectedDatabase({ url, uri }), 'keyv-url-option')
})

test('`db` option takes precedence over the connection string', async t => {
  const url = urlWithDatabase('keyv-url-option')
  t.is(
    await selectedDatabase(url, { db: 'keyv-db-option' }),
    'keyv-db-option'
  )
})

test('other options are handed to the driver', async t => {
  const store = new KeyvMongo(mongoURL, { appName: 'keyv-app' })
  await store.connect
  t.is(store.client.options.appName, 'keyv-app')
})
