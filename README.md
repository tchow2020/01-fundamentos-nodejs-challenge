# 01-fundamentos-nodejs-challenge

Project developed during Rocketseat's NLW event.

## Project Setup

### Prerequisites

- Install the latest version of `pnpm` globally:

  ```bash
  npm install -g pnpm@latest
  ```

- Install all packages of the project:

  ```bash
  pnpm install
  ```

- If you don't already have TypeScript installed, first install it as a development dependency:

  ```bash
  pnpm install typescript --save-dev
  ```

- To create the tsconfig.json file in a TypeScript project, the command is:

  ```bash
  pnpm tsc --init
  ```

## Prisma

```bash
pnpm i prisma -D
```

```bash
pnpm prisma generate
```

```bash
pnpm prisma migrate dev
```

```bash
pnpm prisma init --datasource-provider SQLite - to run prism with SQLite
```

```bash
pnpm prisma studio - to browse a prism visual localhost
```
