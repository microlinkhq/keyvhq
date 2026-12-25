/* eslint-disable no-new */

import Keyv from '@keyvhq/core'
import KeyvMongo from '../src'

new Keyv({ store: new KeyvMongo('mongodb://user:pass@localhost:27017/dbname', { collection: 'cache' }) })

new KeyvMongo({ uri: 'mongodb://user:pass@localhost:27017/dbname' })
new KeyvMongo({ uri: 'mongodb://user:pass@localhost:27017/dbname', collection: 'cache' })
new KeyvMongo({ collection: 'cache' })
new KeyvMongo({ db: 'dbname' })
new KeyvMongo({ url: 'mongodb://user:pass@localhost:27017/dbname' })
new KeyvMongo('mongodb://user:pass@localhost:27017/dbname')

const mongo = new KeyvMongo('mongodb://user:pass@localhost:27017/dbname')
new Keyv({ store: mongo })
