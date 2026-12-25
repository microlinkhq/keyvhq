import { Store } from '@keyvhq/core'
import { MongoClientOptions } from 'mongodb'

declare class KeyvMongo<TValue> implements Store<TValue> {
  constructor (uri?: string)
  constructor (options?: KeyvMongo.Options)
  constructor (uri: string, options?: KeyvMongo.Options)

  get (key: string): Promise<TValue>
  has (key: string): Promise<boolean>
  set (key: string, value: TValue, ttl?: number): Promise<boolean>
  delete (key: string): Promise<boolean>
  clear (): Promise<void>
  iterator (): AsyncGenerator
}

declare namespace KeyvMongo {
  interface Options extends MongoClientOptions {
    url?: string | undefined
    uri?: string | undefined
    db?: string | undefined
    collection?: string | undefined
  }
}

export = KeyvMongo
