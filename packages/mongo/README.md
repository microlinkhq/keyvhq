# @keyvhq/mongo [<img width="100" align="right" src="https://keyvhq.js.org/media/logo-sunset.svg" alt="keyv">](https://github.com/microlinkhq/keyv/packages/mongo)

> MongoDB storage adapter for [Keyv](https://github.com/microlinkhq/keyv).

Uses TTL indexes to automatically remove expired documents. However [MongoDB doesn't guarantee data will be deleted immediately upon expiration](https://docs.mongodb.com/manual/core/index-ttl/#timing-of-the-delete-operation), so expiry dates are revalidated in Keyv.

## Install

```shell
npm install --save @keyvhq/core @keyvhq/mongo
```

## Requirements

This adapter ships the [MongoDB Node.js driver 8](https://github.com/mongodb/node-mongodb-native/releases/tag/v8.0.0), which requires Node.js 22.24.0 or later and MongoDB Server 4.4 or later. On an older Node.js or server, stay on `@keyvhq/mongo@~2.2`.

Upgrading from 2.2:

- Remove `useNewUrlParser` and `useUnifiedTopology` if you pass them: the driver now throws on both.
- Any other option is handed to [`MongoClient`](https://mongodb.github.io/node-mongodb-native/8.0/interfaces/MongoClientOptions.html), so check yours against the driver release notes.
- The driver no longer installs [`@aws-sdk/credential-providers`](https://www.npmjs.com/package/@aws-sdk/credential-providers) or [`socks`](https://www.npmjs.com/package/socks). Install the first if you use `MONGODB-AWS` authentication, and the second if you connect through a SOCKS5 proxy. TypeScript projects also need `@types/node` installed.
- With `MONGODB-AWS`, a username and password in the connection string now throw. Provide the credentials in a way the AWS SDK reads, such as environment variables.
- If you call the driver through the adapter's `client`, `db` or `store` properties, use promises: callbacks are gone.
- The stored documents and indexes are unchanged, so an existing collection needs no migration.

## Usage

> **NOTE**: Pass the connection string as the first argument or as the `url` option. `uri` is accepted as an alias.

```js
const KeyvMongo = require('@keyvhq/mongo')
const Keyv = require('@keyvhq/core')

const keyv = new Keyv({
  store: new KeyvMongo('mongodb://user:pass@localhost:27017/dbname')
})
```

You can specify the collection name, by default `'keyv'` is used:

```js
const KeyvMongo = require('@keyvhq/mongo')
const Keyv = require('@keyvhq/core')

const keyv = new Keyv({
  store: new KeyvMongo('mongodb://user:pass@localhost:27017/dbname', {
    collection: 'cache'
  })
})
```

You can select the database with the `db` option, which takes precedence over the one in the connection string:

```js
const KeyvMongo = require('@keyvhq/mongo')
const Keyv = require('@keyvhq/core')

const keyv = new Keyv({
  store: new KeyvMongo('mongodb://user:pass@localhost:27017', {
    db: 'dbname'
  })
})
```

## License

**@keyvhq/mongo** © [Luke Childs](https://lukechilds.co), released under the [MIT](https://github.com/microlinkhq/keyvhq/blob/master/LICENSE.md) License.<br/>
Maintained by [Microlink](https://microlink.io) with help from [contributors](https://github.com/microlinkhq/keyvhq/contributors).

> [microlink.io](https://microlink.io) · GitHub [microlinkhq](https://github.com/microlinkhq) · X [@microlinkhq](https://x.com/microlinkhq)
