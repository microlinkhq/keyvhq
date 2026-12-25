# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.4.0](https://github.com/microlinkhq/keyhq/compare/v2.3.4...v2.4.0) (2026-12-25)

### Features

* **mongo:** require mongodb 8 and Node.js 22.24 ([#306](https://github.com/microlinkhq/keyhq/issues/306)) ([5c3af04](https://github.com/microlinkhq/keyhq/commit/5c3af04bd91ec83747b4595717afba4bb9eb587b))

## [2.3.4](https://github.com/microlinkhq/keyhq/compare/v2.3.3...v2.3.4) (2026-12-21)

**Note:** Version bump only for package @keyvhq/monorepo

## [2.3.3](https://github.com/microlinkhq/keyhq/compare/v2.3.2...v2.3.3) (2026-12-18)

**Note:** Version bump only for package @keyvhq/monorepo

## [2.3.2](https://github.com/microlinkhq/keyhq/compare/v2.3.1...v2.3.2) (2026-12-10)

**Note:** Version bump only for package @keyvhq/monorepo

## [2.3.1](https://github.com/microlinkhq/keyhq/compare/v2.3.0...v2.3.1) (2026-12-06)

**Note:** Version bump only for package @keyvhq/monorepo

## [2.3.0](https://github.com/microlinkhq/keyhq/compare/v2.2.14...v2.3.0) (2026-12-03)

### Features

* **memoize:** share a pending run only within one `pendingGroup` ([#298](https://github.com/microlinkhq/keyhq/issues/298)) ([a28387c](https://github.com/microlinkhq/keyhq/commit/a28387cda56d33279a78c3125e2323a61bc83786))

## [2.2.14](https://github.com/microlinkhq/keyhq/compare/v2.2.13...v2.2.14) (2026-11-27)

**Note:** Version bump only for package @keyvhq/monorepo

## [2.2.13](https://github.com/microlinkhq/keyhq/compare/v2.2.12...v2.2.13) (2026-10-29)

### Bug Fixes

* **types:** describe the CommonJS export with export = ([#293](https://github.com/microlinkhq/keyhq/issues/293)) ([ff6d2c4](https://github.com/microlinkhq/keyhq/commit/ff6d2c4e43cb92db9d96fa8faac77ea1127803c4))

## [2.2.12](https://github.com/microlinkhq/keyhq/compare/v2.2.11...v2.2.12) (2026-10-28)

### Bug Fixes

* declare the real minimum Node.js version ([#292](https://github.com/microlinkhq/keyhq/issues/292)) ([8a2844b](https://github.com/microlinkhq/keyhq/commit/8a2844b31c88b9049d7bc48bdd82988492b2cd38))

## [2.2.11](https://github.com/microlinkhq/keyhq/compare/v2.2.10...v2.2.11) (2026-10-28)

### Bug Fixes

* **sql:** escape backslashes in MySQL keys and patterns ([#290](https://github.com/microlinkhq/keyhq/issues/290)) ([921e588](https://github.com/microlinkhq/keyhq/commit/921e588686146250299437fa1d58d0b3dc956756))

## [2.2.10](https://github.com/microlinkhq/keyhq/compare/v2.2.9...v2.2.10) (2026-10-28)

### Bug Fixes

* delete expired keys before get and iteration continue ([#291](https://github.com/microlinkhq/keyhq/issues/291)) ([d7fd802](https://github.com/microlinkhq/keyhq/commit/d7fd80230d1e22c158f321a4e3483481bfc7c054)), references [#287](https://github.com/microlinkhq/keyhq/issues/287) [#290](https://github.com/microlinkhq/keyhq/issues/290)

## [2.2.9](https://github.com/microlinkhq/keyhq/compare/v2.2.8...v2.2.9) (2026-10-28)

### Bug Fixes

* **redis:** keep scanning until the cursor returns to 0 ([#288](https://github.com/microlinkhq/keyhq/issues/288)) ([bfb2cbd](https://github.com/microlinkhq/keyhq/commit/bfb2cbdcc3e7e6a0c40c6780cf1072d2dce526bb))
* **stats:** save on the configured interval ([#289](https://github.com/microlinkhq/keyhq/issues/289)) ([0a2f2ab](https://github.com/microlinkhq/keyhq/commit/0a2f2ab20cd2d107671a011d29dae25fd96fe03b))

## [2.2.8](https://github.com/microlinkhq/keyhq/compare/v2.2.7...v2.2.8) (2026-10-28)

### Performance Improvements

* **core:** drop json-buffer, serialize with native JSON ([#283](https://github.com/microlinkhq/keyhq/issues/283)) ([e13cd2c](https://github.com/microlinkhq/keyhq/commit/e13cd2c0e88dbd4b99558a5b9690e0d3af2c8845)), references [Buffer#toJSON](https://github.com/Buffer/issues/toJSON) [Buffer#toJSON](https://github.com/Buffer/issues/toJSON)

## [2.2.7](https://github.com/microlinkhq/keyhq/compare/v2.2.6...v2.2.7) (2026-08-03)

### Bug Fixes

* **ci:** pin TypeScript so ts-standard can load ([#278](https://github.com/microlinkhq/keyhq/issues/278)) ([782449c](https://github.com/microlinkhq/keyhq/commit/782449c779583d06aa98558173129ebb2aa9b06f))

## [2.2.6](https://github.com/microlinkhq/keyhq/compare/v2.2.5...v2.2.6) (2026-08-02)

### Bug Fixes

* **multi:** convert absolute expires to TTL when backfilling local ([#273](https://github.com/microlinkhq/keyhq/issues/273)) ([685fe70](https://github.com/microlinkhq/keyhq/commit/685fe70ed49e24e0c319adc532627048e50be2f2)), closes [MultiCache#get](https://github.com/MultiCache/issues/get)

## [2.2.5](https://github.com/microlinkhq/keyhq/compare/v2.2.4...v2.2.5) (2026-06-14)

### Bug Fixes

* **memoize:** isolate force bypass and recover stuck pending during stale window ([#268](https://github.com/microlinkhq/keyhq/issues/268)) ([454ee6b](https://github.com/microlinkhq/keyhq/commit/454ee6bb2ce0601a0664ab97b2b8c16582c50e2d))

## [2.2.4](https://github.com/microlinkhq/keyhq/compare/v2.2.3...v2.2.4) (2026-06-09)

### Bug Fixes

* **compress:** correct type definitions to match implementation ([#267](https://github.com/microlinkhq/keyhq/issues/267)) ([b3a2e6c](https://github.com/microlinkhq/keyhq/commit/b3a2e6c1bb464b0eea3834b0e77f51b459ba995a))
* **memoize:** skip stale fast-path on forced expiration ([#266](https://github.com/microlinkhq/keyhq/issues/266)) ([dd850f0](https://github.com/microlinkhq/keyhq/commit/dd850f0e555b8d74e2a6d6c2306d8c8e4e3f3665))

## [2.2.3](https://github.com/microlinkhq/keyhq/compare/v2.2.2...v2.2.3) (2026-05-26)

**Note:** Version bump only for package @keyvhq/monorepo

## [2.2.2](https://github.com/microlinkhq/keyhq/compare/v2.2.1...v2.2.2) (2026-05-07)

**Note:** Version bump only for package @keyvhq/monorepo

## [2.2.1](https://github.com/microlinkhq/keyhq/compare/v2.2.0...v2.2.1) (2026-05-06)

### Bug Fixes

* build dependencies ([#255](https://github.com/microlinkhq/keyhq/issues/255)) ([42b4d31](https://github.com/microlinkhq/keyhq/commit/42b4d315704db81a6ed8bf0f941b6fdac7435739))

# [2.2.0](https://github.com/microlinkhq/keyhq/compare/v2.1.17...v2.2.0) (2026-03-03)

### Features

* **types:** add TypeScript type definitions to compress, offline, and sql packages ([#242](https://github.com/microlinkhq/keyhq/issues/242)) ([c98a996](https://github.com/microlinkhq/keyhq/commit/c98a996b015c8ff82ad28016b2ad6ba6178f8983))

## [2.1.17](https://github.com/microlinkhq/keyhq/compare/v2.1.16...v2.1.17) (2026-03-01)

**Note:** Version bump only for package @keyvhq/monorepo

## [2.1.16](https://github.com/microlinkhq/keyhq/compare/v2.1.15...v2.1.16) (2026-02-10)

### Bug Fixes

* **memoize:** clear cache under error ([#240](https://github.com/microlinkhq/keyhq/issues/240)) ([97ce9d0](https://github.com/microlinkhq/keyhq/commit/97ce9d0e708b2961e4adfa514cbc0fc42e92733a)), closes [#239](https://github.com/microlinkhq/keyhq/issues/239)

## [2.1.15](https://github.com/microlinkhq/keyhq/compare/v2.1.14...v2.1.15) (2026-02-04)

### Performance Improvements

* **core:** optimization improvements ([#237](https://github.com/microlinkhq/keyhq/issues/237)) ([7d88b5d](https://github.com/microlinkhq/keyhq/commit/7d88b5d40de3b8f7ca095c2e646305c236b1ac0d))
* general improvements ([#238](https://github.com/microlinkhq/keyhq/issues/238)) ([fc4c297](https://github.com/microlinkhq/keyhq/commit/fc4c2979bf4bc479f4cf91b8b4e6231e2e4c0ad6))

## [2.1.14](https://github.com/microlinkhq/keyhq/compare/v2.1.13...v2.1.14) (2026-02-04)

**Note:** Version bump only for package @keyvhq/monorepo

## [2.1.13](https://github.com/microlinkhq/keyhq/compare/v2.1.12...v2.1.13) (2026-02-04)

**Note:** Version bump only for package @keyvhq/monorepo

## [2.1.12](https://github.com/microlinkhq/keyhq/compare/v2.1.11...v2.1.12) (2026-01-11)

**Note:** Version bump only for package @keyvhq/monorepo

## [2.1.11](https://github.com/microlinkhq/keyhq/compare/v2.1.10...v2.1.11) (2025-09-24)

**Note:** Version bump only for package @keyvhq/monorepo

## [2.1.10](https://github.com/microlinkhq/keyhq/compare/v2.1.9...v2.1.10) (2025-07-31)

**Note:** Version bump only for package @keyvhq/monorepo

## [2.1.9](https://github.com/microlinkhq/keyhq/compare/v2.1.8...v2.1.9) (2025-05-20)

**Note:** Version bump only for package @keyvhq/monorepo

## [2.1.8](https://github.com/microlinkhq/keyhq/compare/v2.1.7...v2.1.8) (2025-03-13)

**Note:** Version bump only for package @keyvhq/monorepo

## [2.1.7](https://github.com/microlinkhq/keyhq/compare/v2.1.6...v2.1.7) (2025-02-20)

**Note:** Version bump only for package @keyvhq/monorepo

## [2.1.6](https://github.com/microlinkhq/keyhq/compare/v2.1.5...v2.1.6) (2024-09-24)

**Note:** Version bump only for package @keyvhq/monorepo

## [2.1.5](https://github.com/microlinkhq/keyhq/compare/v2.1.4...v2.1.5) (2024-07-30)

**Note:** Version bump only for package @keyvhq/monorepo

## [2.1.4](https://github.com/microlinkhq/keyhq/compare/v2.1.3...v2.1.4) (2024-04-28)

### Performance Improvements

* **redis:** clear while scan ([#207](https://github.com/microlinkhq/keyhq/issues/207)) ([91c0af7](https://github.com/microlinkhq/keyhq/commit/91c0af710927a5da890ffae4f91f1a0731c446e6))

## [2.1.3](https://github.com/microlinkhq/keyhq/compare/v2.1.2...v2.1.3) (2024-04-28)

### Bug Fixes

* **redis:** add Redis type ([e819f7a](https://github.com/microlinkhq/keyhq/commit/e819f7a1b19d12e25aa63e23379f8b7feab6f3d3)), closes [#205](https://github.com/microlinkhq/keyhq/issues/205)

## [2.1.2](https://github.com/microlinkhq/keyhq/compare/v2.1.1...v2.1.2) (2024-04-25)

### Bug Fixes

* **redis:** expose Redis constructor ([b8ead88](https://github.com/microlinkhq/keyhq/commit/b8ead883b26cc17e097f81207ec52c7e238b67c7)), closes [#205](https://github.com/microlinkhq/keyhq/issues/205)

## [2.1.1](https://github.com/microlinkhq/keyhq/compare/v2.1.0...v2.1.1) (2024-04-23)

**Note:** Version bump only for package @keyvhq/monorepo

# [2.1.0](https://github.com/microlinkhq/keyhq/compare/v2.0.3...v2.1.0) (2023-09-29)

### Features

* memoize: add typescript definition ([#195](https://github.com/microlinkhq/keyhq/issues/195)) ([ea05353](https://github.com/microlinkhq/keyhq/commit/ea05353ce1b724a003ce36745d6d91b41f10ca7a))

## [2.0.3](https://github.com/microlinkhq/keyhq/compare/v2.0.2...v2.0.3) (2023-06-20)

**Note:** Version bump only for package @keyvhq/monorepo

## [2.0.2](https://github.com/microlinkhq/keyhq/compare/v2.0.1...v2.0.2) (2023-05-16)

**Note:** Version bump only for package @keyvhq/monorepo

## [2.0.1](https://github.com/microlinkhq/keyhq/compare/v2.0.0...v2.0.1) (2023-05-08)

**Note:** Version bump only for package @keyvhq/monorepo

# [2.0.0](https://github.com/microlinkhq/keyhq/compare/v1.6.28...v2.0.0) (2023-04-22)

### Features

* shipped v2 ([#169](https://github.com/microlinkhq/keyhq/issues/169)) ([cc78e75](https://github.com/microlinkhq/keyhq/commit/cc78e75b281111c7e57e30d7554b9772c83f2baa))

### BREAKING CHANGES

* The EventEmitter behavior has been completely removed

## [1.6.28](https://github.com/microlinkhq/keyvhq/compare/v1.6.27...v1.6.28) (2023-02-27)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.6.27](https://github.com/microlinkhq/keyvhq/compare/v1.6.26...v1.6.27) (2023-01-30)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.6.26](https://github.com/microlinkhq/keyvhq/compare/v1.6.25...v1.6.26) (2023-01-29)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.6.25](https://github.com/microlinkhq/keyvhq/compare/v1.6.24...v1.6.25) (2022-10-20)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.6.24](https://github.com/microlinkhq/keyvhq/compare/v1.6.23...v1.6.24) (2022-09-24)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.6.23](https://github.com/microlinkhq/keyvhq/compare/v1.6.22...v1.6.23) (2022-08-24)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.6.22](https://github.com/microlinkhq/keyvhq/compare/v1.6.21...v1.6.22) (2022-08-19)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.6.21](https://github.com/microlinkhq/keyvhq/compare/v1.6.20...v1.6.21) (2022-07-22)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.6.20](https://github.com/microlinkhq/keyvhq/compare/v1.6.19...v1.6.20) (2022-07-12)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.6.19](https://github.com/microlinkhq/keyvhq/compare/v1.6.18...v1.6.19) (2022-07-12)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.6.18](https://github.com/microlinkhq/keyvhq/compare/v1.6.17...v1.6.18) (2022-07-12)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.6.17](https://github.com/microlinkhq/keyvhq/compare/v1.6.16...v1.6.17) (2022-06-27)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.6.16](https://github.com/microlinkhq/keyvhq/compare/v1.6.15...v1.6.16) (2022-06-22)

### Bug Fixes

* remove v18 ([b6ea45b](https://github.com/microlinkhq/keyvhq/commit/b6ea45bbe71947f0b20c57f112d09537d4c15b90))
* use mysql pool instead of connection ([0f87178](https://github.com/microlinkhq/keyvhq/commit/0f87178bcdb2eacf69d3cc822054f4d5ab876182))

## [1.6.15](https://github.com/microlinkhq/keyvhq/compare/v1.6.14...v1.6.15) (2022-06-07)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.6.14](https://github.com/microlinkhq/keyvhq/compare/v1.6.13...v1.6.14) (2022-05-29)

### Bug Fixes

* added async deserialize/serialize functions ([703b98b](https://github.com/microlinkhq/keyvhq/commit/703b98b918d235bac76760e20e907e0bc028bfa0))

## [1.6.13](https://github.com/microlinkhq/keyvhq/compare/v1.6.12...v1.6.13) (2022-05-22)

### Bug Fixes

* associate `emitErros` with keyv instance ([3a88e0a](https://github.com/microlinkhq/keyvhq/commit/3a88e0a4af316769c1845a9f5c82a3b8d25120e2))

## [1.6.12](https://github.com/microlinkhq/keyvhq/compare/v1.6.11...v1.6.12) (2022-05-12)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.6.11](https://github.com/microlinkhq/keyvhq/compare/v1.6.10...v1.6.11) (2022-04-05)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.6.10](https://github.com/microlinkhq/keyvhq/compare/v1.6.9...v1.6.10) (2022-04-01)

### Bug Fixes

* **types:** fixed typings in redis ([9fc462f](https://github.com/microlinkhq/keyvhq/commit/9fc462fd068eac98a1ec185a5e8ffbea912af72f))

## [1.6.9](https://github.com/microlinkhq/keyvhq/compare/v1.6.8...v1.6.9) (2022-03-30)

### Bug Fixes

* **core:** wait deserialize promise ([b5f3f1c](https://github.com/microlinkhq/keyvhq/commit/b5f3f1c4f93e79185807b3831ba37802ab9e10fc))

## [1.6.8](https://github.com/microlinkhq/keyvhq/compare/v1.6.7...v1.6.8) (2022-03-28)

### Bug Fixes

* **multi:** wait deserialize promise ([898fcbe](https://github.com/microlinkhq/keyvhq/commit/898fcbe10f63dcf933cc7b713118560515afe2fd))

## [1.6.7](https://github.com/microlinkhq/keyvhq/compare/v1.6.6...v1.6.7) (2022-03-13)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.6.6](https://github.com/microlinkhq/keyvhq/compare/v1.6.4...v1.6.6) (2022-03-09)

### Bug Fixes

* changed all adapter apis to support (uri, option) ([f78a5dd](https://github.com/microlinkhq/keyvhq/commit/f78a5dd26ebcb2661d99c61328fbd92d9c462149))
* correct glob pattern for nano-staged ([85008fd](https://github.com/microlinkhq/keyvhq/commit/85008fd59709329848e9756a484cd0dceb58b3cd))
* linter ([328d51c](https://github.com/microlinkhq/keyvhq/commit/328d51c1a16f753d9341246184eab79203afdda4))
* linter ([c36c964](https://github.com/microlinkhq/keyvhq/commit/c36c964a16e79d8bd0e4fd62a926293e89ea0472))

## [1.6.5](https://github.com/microlinkhq/keyvhq/compare/v1.6.4...v1.6.5) (2022-03-09)

### Bug Fixes

* changed all adapter apis to support (uri, option) ([f78a5dd](https://github.com/microlinkhq/keyvhq/commit/f78a5dd26ebcb2661d99c61328fbd92d9c462149))
* correct glob pattern for nano-staged ([85008fd](https://github.com/microlinkhq/keyvhq/commit/85008fd59709329848e9756a484cd0dceb58b3cd))
* linter ([328d51c](https://github.com/microlinkhq/keyvhq/commit/328d51c1a16f753d9341246184eab79203afdda4))
* linter ([c36c964](https://github.com/microlinkhq/keyvhq/commit/c36c964a16e79d8bd0e4fd62a926293e89ea0472))

## [1.6.4](https://github.com/microlinkhq/keyvhq/compare/v1.6.3...v1.6.4) (2022-01-24)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.6.3](https://github.com/microlinkhq/keyvhq/compare/v1.6.2...v1.6.3) (2021-12-01)

### Bug Fixes

* removed dupe titles ([273cd62](https://github.com/microlinkhq/keyvhq/commit/273cd6218417b9e131ad5393deb884ab1aaec7fa))

## [1.6.2](https://github.com/microlinkhq/keyvhq/compare/v1.6.1...v1.6.2) (2021-11-08)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.6.1](https://github.com/microlinkhq/keyvhq/compare/v1.6.0...v1.6.1) (2021-10-14)

**Note:** Version bump only for package @keyvhq/monorepo

# [1.6.0](https://github.com/microlinkhq/keyvhq/compare/v1.5.2...v1.6.0) (2021-10-05)

### Bug Fixes

- **test:** increased timeout for iterator resolving ([1a51f3e](https://github.com/microlinkhq/keyvhq/commit/1a51f3e90a1112f0cdb83c2c23f959517e8b0f82))

### Features

- **node:** v13 ([#40927](https://github.com/microlinkhq/keyvhq/issues/40927)) ([c70b1d8](https://github.com/microlinkhq/keyvhq/commit/c70b1d8c0a682fe9f45747a556ab8ea489964a09))

## [1.5.2](https://github.com/microlinkhq/keyvhq/compare/v1.5.1...v1.5.2) (2021-09-22)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.5.1](https://github.com/microlinkhq/keyvhq/compare/v1.5.0...v1.5.1) (2021-09-16)

**Note:** Version bump only for package @keyvhq/monorepo

# [1.5.0](https://github.com/microlinkhq/keyvhq/compare/v1.4.0...v1.5.0) (2021-09-15)

### Bug Fixes

- **test:** t.fail instead of t.throw ([98b9551](https://github.com/microlinkhq/keyvhq/commit/98b955140930d25814041ca3237bc005b7824c64))

### Features

- multicache ([2defb17](https://github.com/microlinkhq/keyvhq/commit/2defb17149af82bfdc8f87119c15431e59873e8c))

### Performance Improvements

- do parallel when is possible ([fed8ded](https://github.com/microlinkhq/keyvhq/commit/fed8dedf5d022fd51bbe556bff65e2962141a0c0))

# [1.4.0](https://github.com/microlinkhq/keyvhq/compare/v1.3.0...v1.4.0) (2021-09-12)

### Bug Fixes

- convert key to string if possible ([4a232b9](https://github.com/microlinkhq/keyvhq/commit/4a232b95ee8e056eab1abc59c0d5275f7250349c))
- fixed namespacing bugs ([f14cd4f](https://github.com/microlinkhq/keyvhq/commit/f14cd4f1651fc866e96785dff0f33f807a1b8493))
- namespace api ([fd07736](https://github.com/microlinkhq/keyvhq/commit/fd07736aee52c9bde9a81f075faa85c39d72cc51))
- no namespaced iteration of maps ([77b9724](https://github.com/microlinkhq/keyvhq/commit/77b9724fe4169331ed09539236729237d7c7cefa))
- **test:** t.fail instead of t.throw ([5dfd9bb](https://github.com/microlinkhq/keyvhq/commit/5dfd9bbdf2b21473e9f5d9a89ac552cce5e26a69))

### Features

- use empty namespace by default ([a2872d3](https://github.com/microlinkhq/keyvhq/commit/a2872d3ec5ee3cb6445fc97bd129505d43e90c0e))

# [1.3.0](https://github.com/microlinkhq/keyvhq/compare/v1.2.7...v1.3.0) (2021-09-01)

### Bug Fixes

- **mongo:** updated check for nonexistent key ([2f9a153](https://github.com/microlinkhq/keyvhq/commit/2f9a153c1998e5ff2b59c1a1c92a32c58ff95368))
- redis iterator not working when keys are present ([ba7d28c](https://github.com/microlinkhq/keyvhq/commit/ba7d28cde0fe86e305f7db125d12629938fc5a70))

### Features

- add compress decorator ([cd089b6](https://github.com/microlinkhq/keyvhq/commit/cd089b65dbed6183df722d618a7deebbed070650))
- add offline decorator ([86a57c8](https://github.com/microlinkhq/keyvhq/commit/86a57c86ef463eaf7aebf4d0d0b6fcebdb1925f9))

## [1.2.7](https://github.com/microlinkhq/keyvhq/compare/v1.2.6...v1.2.7) (2021-08-24)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.2.6](https://github.com/microlinkhq/keyvhq/compare/v1.2.5...v1.2.6) (2021-08-24)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.2.5](https://github.com/microlinkhq/keyvhq/compare/v1.2.4...v1.2.5) (2021-08-19)

### Features

- **memoize:** add a way to invalidate on demand ([82e713b](https://github.com/microlinkhq/keyvhq/commit/82e713b3e73686598f2a5a815467aa9ba6e7d532))

## [1.2.4](https://github.com/microlinkhq/keyvhq/compare/v1.2.3...v1.2.4) (2021-08-19)

### Bug Fixes

- stale ttl value could be 0 ([694ea16](https://github.com/microlinkhq/keyvhq/commit/694ea1680eac5245c78af296033fa96c845ca9f4))

## [1.2.3](https://github.com/microlinkhq/keyvhq/compare/v1.2.2...v1.2.3) (2021-08-17)

### Bug Fixes

- indent ([0e2c243](https://github.com/microlinkhq/keyvhq/commit/0e2c243d687676ed200ac4390d2c30be79db19f1))

## [1.2.2](https://github.com/microlinkhq/keyvhq/compare/v1.2.1...v1.2.2) (2021-08-16)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.2.1](https://github.com/microlinkhq/keyvhq/compare/v1.2.0...v1.2.1) (2021-08-12)

**Note:** Version bump only for package @keyvhq/monorepo

# [1.2.0](https://github.com/microlinkhq/keyvhq/compare/v1.1.1...v1.2.0) (2021-08-11)

### Bug Fixes

- clear pending after stale is refreshed ([ee49c03](https://github.com/microlinkhq/keyvhq/commit/ee49c03b1e6f88231b385f16b2e1ab0688464333))

### Features

- expose more memoize methods ([c032e93](https://github.com/microlinkhq/keyvhq/commit/c032e939e787bfadf587cd89fde2a9f225307ac5))

## [1.1.1](https://github.com/microlinkhq/keyvhq/compare/v1.1.0...v1.1.1) (2021-07-30)

**Note:** Version bump only for package @keyvhq/monorepo

# [1.1.0](https://github.com/microlinkhq/keyvhq/compare/v1.0.2...v1.1.0) (2021-07-30)

### Bug Fixes

- exit early if undefined ([2926ab6](https://github.com/microlinkhq/keyvhq/commit/2926ab697e2f6bf866743e8d31e4a42bc10d2cd2))
- mongooptions ([10b1f9a](https://github.com/microlinkhq/keyvhq/commit/10b1f9ac01c7fc2bbc0830c5dcdfe80a320a845d))
- removed tls ([81aafe1](https://github.com/microlinkhq/keyvhq/commit/81aafe192e9612bb496f41053bf4520140e6776a))
- setup namespace at store ([8ccbb75](https://github.com/microlinkhq/keyvhq/commit/8ccbb7533d011fd11a3ffda96e3fe6854fa3e2b8))

### Features

- add memoize package ([25e1c4f](https://github.com/microlinkhq/keyvhq/commit/25e1c4f94115dc99e72d1dca28c3e31211d45b5a))

## [1.0.2](https://github.com/microlinkhq/keyvhq/compare/v1.0.1...v1.0.2) (2021-07-16)

**Note:** Version bump only for package @keyvhq/monorepo

## [1.0.1](https://github.com/microlinkhq/keyvhq/compare/v1.0.0...v1.0.1) (2021-07-16)

**Note:** Version bump only for package @keyvhq/monorepo

# [](https://github.com/microlinkhq/keyvhq/compare/v1.0.0...v) (2021-07-16)

# [1.0.0](https://github.com/microlinkhq/keyvhq/compare/v0.2.4...v1.0.0) (2021-07-16)

### Bug Fixes

- add missing dev dependency ([a7a6d76](https://github.com/microlinkhq/keyvhq/commit/a7a6d76d5d1ce7fb998de44a09ae040cb78edeb3))

### Features

- add emitErrors option ([0c13a18](https://github.com/microlinkhq/keyvhq/commit/0c13a187b6793bd4a5a4b782f9f6fd3ab5c5e68b))

## [0.2.4](https://github.com/microlinkhq/keyvhq/compare/v0.2.0...v0.2.4) (2021-07-01)

### Bug Fixes

- typo keyvNamepsaceTests -> keyvNamepsaceTests ([d5b5577](https://github.com/microlinkhq/keyvhq/commit/d5b5577bf0bb151e0717a833ac8fae6cb5d1165f))
- typo opts -> options ([ce95753](https://github.com/microlinkhq/keyvhq/commit/ce957538f2881a0c31397a4f87b74efa081880b0))

# [0.2.0](https://github.com/microlinkhq/keyvhq/compare/v0.1.1-alpha.0...v0.2.0) (2021-05-24)

## [0.1.1-alpha.0](https://github.com/microlinkhq/keyvhq/compare/v0.0.6-alpha.0...v0.1.1-alpha.0) (2021-04-18)

## [0.0.6-alpha.0](https://github.com/microlinkhq/keyvhq/compare/v0.0.5-alpha.0...v0.0.6-alpha.0) (2021-04-17)

## [0.0.5-alpha.0](https://github.com/microlinkhq/keyvhq/compare/v0.0.4-alpha.0...v0.0.5-alpha.0) (2021-04-17)

## [0.0.4-alpha.0](https://github.com/microlinkhq/keyvhq/compare/v0.0.3-alpha.0...v0.0.4-alpha.0) (2021-04-17)

## [0.0.3-alpha.0](https://github.com/microlinkhq/keyvhq/compare/v0.0.2-alpha.0...v0.0.3-alpha.0) (2021-04-17)

## [0.0.2-alpha.0](https://github.com/microlinkhq/keyvhq/compare/v0.0.1-alpha.0...v0.0.2-alpha.0) (2021-04-17)

## [0.0.1-alpha.0](https://github.com/microlinkhq/keyvhq/compare/b3f81193acc7f2ed661c4adaae461ba816061389...v0.0.1-alpha.0) (2021-04-17)

### Bug Fixes

- **package:** update @keyv/sql to version 1.0.6 ([#14](https://github.com/microlinkhq/keyvhq/issues/14)) ([5bc9bbf](https://github.com/microlinkhq/keyvhq/commit/5bc9bbf4bfb9132a5efc634575056b255bb565b4))
- **package:** update @keyv/sql to version 1.0.6 ([#18](https://github.com/microlinkhq/keyvhq/issues/18)) ([31cde3e](https://github.com/microlinkhq/keyvhq/commit/31cde3e828b7f7eefebd7b30a7ae1f89a96d75e9))
- **package:** update @keyv/sql to version 1.1.0 ([#19](https://github.com/microlinkhq/keyvhq/issues/19)) ([bd65ae2](https://github.com/microlinkhq/keyvhq/commit/bd65ae29a8c1e19783577994b5ab5aee921bbe56))
- **package:** update @keyv/sql to version 1.1.1 ([#22](https://github.com/microlinkhq/keyvhq/issues/22)) ([f59d50d](https://github.com/microlinkhq/keyvhq/commit/f59d50dcfa5496fa56767f942dc0c66be0e64221)), closes [#20](https://github.com/microlinkhq/keyvhq/issues/20)
- **package:** update @keyv/sql to version 1.1.2 ([#20](https://github.com/microlinkhq/keyvhq/issues/20)) ([8545d89](https://github.com/microlinkhq/keyvhq/commit/8545d89d4d2666b188ec9c21b37385743686dc83))
- **package:** update json-buffer to version 3.0.1 ([b3f8119](https://github.com/microlinkhq/keyvhq/commit/b3f81193acc7f2ed661c4adaae461ba816061389))
- **package:** update keyv-sequelize to version 0.1.0 ([#3](https://github.com/microlinkhq/keyvhq/issues/3)) ([fddf4de](https://github.com/microlinkhq/keyvhq/commit/fddf4de9a9e8b679b5f07b719279abbb50d53e2f))
- **package:** update sql to version 0.2.0 ([#6](https://github.com/microlinkhq/keyvhq/issues/6)) ([e74c6a9](https://github.com/microlinkhq/keyvhq/commit/e74c6a97279a79d3cdde4010a2d244c64aaf5522))
- **package:** update sql to version 0.2.3 ([#8](https://github.com/microlinkhq/keyvhq/issues/8)) ([c270bb8](https://github.com/microlinkhq/keyvhq/commit/c270bb83f6935fae414137fa582423d3bbd33f0b)), closes [#7](https://github.com/microlinkhq/keyvhq/issues/7)
- **package:** update sql to version 0.2.4 ([#4](https://github.com/microlinkhq/keyvhq/issues/4)) ([1f6e98f](https://github.com/microlinkhq/keyvhq/commit/1f6e98f026e57a456fee365ce9dc56cde5f70ba3))
- **package:** update sql to version 0.2.4 ([#4](https://github.com/microlinkhq/keyvhq/issues/4)) ([dee04f0](https://github.com/microlinkhq/keyvhq/commit/dee04f066cf9991c7a800476124c910e482580e5))
- **package:** update sql to version 0.2.4 ([#9](https://github.com/microlinkhq/keyvhq/issues/9)) ([c30c07e](https://github.com/microlinkhq/keyvhq/commit/c30c07e70ed7df115e0dcbd9854bd76f0cf8154b))
- **package:** update sql to version 1.0.2 ([#11](https://github.com/microlinkhq/keyvhq/issues/11)) ([b191741](https://github.com/microlinkhq/keyvhq/commit/b1917411eeaa04b6f29afb96810ddf5258926b27)), closes [#10](https://github.com/microlinkhq/keyvhq/issues/10)
- **package:** update sql to version 1.0.2 ([#6](https://github.com/microlinkhq/keyvhq/issues/6)) ([7e7e235](https://github.com/microlinkhq/keyvhq/commit/7e7e235aacc3e5699556da480769084944f5a0de)), closes [#5](https://github.com/microlinkhq/keyvhq/issues/5)
- **package:** update sql to version 1.0.2 ([#6](https://github.com/microlinkhq/keyvhq/issues/6)) ([26e3e96](https://github.com/microlinkhq/keyvhq/commit/26e3e963fa4773f92eb0f21ce8632e5ffb1b3889)), closes [#5](https://github.com/microlinkhq/keyvhq/issues/5)
- **package:** update sql to version 1.0.3 ([#9](https://github.com/microlinkhq/keyvhq/issues/9)) ([c72121d](https://github.com/microlinkhq/keyvhq/commit/c72121dddfab8672bfd86232242813c8b670f5e5))
- **package:** update mysql2 to version 1.4.2 ([#17](https://github.com/microlinkhq/keyvhq/issues/17)) ([fd78034](https://github.com/microlinkhq/keyvhq/commit/fd7803444bafa1932905c9a927cbf373a58b4724))
- **package:** update pg to version 7.2.0 ([#15](https://github.com/microlinkhq/keyvhq/issues/15)) ([261f1b6](https://github.com/microlinkhq/keyvhq/commit/261f1b6f6e3484f5ae80ff72f5cc10eb1fcb328e))
- **package:** update sqlite3 to version 3.1.9 ([#13](https://github.com/microlinkhq/keyvhq/issues/13)) ([0255ff3](https://github.com/microlinkhq/keyvhq/commit/0255ff33a22e9e3790ed2dad5a75ac19aa194d6d))
- **package:** update sqlite3 to version 4.0.2 ([#40](https://github.com/microlinkhq/keyvhq/issues/40)) ([8e5324e](https://github.com/microlinkhq/keyvhq/commit/8e5324eb8aa19b1677e7118d48dd16fc4f7c238c)), closes [#34](https://github.com/microlinkhq/keyvhq/issues/34)

### Deps

- Upgraded deps ([02d0449](https://github.com/microlinkhq/keyvhq/commit/02d04496c38553d17c0a5b8a59f6874d83de811f))

### Features

- async serialize/deserialize support ([#95](https://github.com/microlinkhq/keyvhq/issues/95)) ([e9eeecc](https://github.com/microlinkhq/keyvhq/commit/e9eeeccdb9b85498111fb9fad5174061ddf356a3))

### Reverts

- Revert "Add everything to .npmignore apart from dist" ([e3c3771](https://github.com/microlinkhq/keyvhq/commit/e3c3771c614036364d7f76c7dc72081510f2c589))
- Revert "pkg.files over .npmignore" ([e99b529](https://github.com/microlinkhq/keyvhq/commit/e99b5297c9ef19f05b5d21a8ebb8306f06a63762))
- Revert "Revert "Support passing both URL and collection name to constructor (#25)"" ([b863ca3](https://github.com/microlinkhq/keyvhq/commit/b863ca352f900755375a2173a8725dbdb2493f5a)), closes [#25](https://github.com/microlinkhq/keyvhq/issues/25)
- Revert "Remove dynamic require (#119)" ([ec9253e](https://github.com/microlinkhq/keyvhq/commit/ec9253ebceef2ea47be54643061bf6de1d11fb43)), closes [#119](https://github.com/microlinkhq/keyvhq/issues/119)

### BREAKING CHANGES

- since exports are now different

Signed-off-by: Jytesh <44925963+Jytesh@users.noreply.github.com>
