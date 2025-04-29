# 01-fundamentos-nodejs-challenge

Challenge 1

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

- To use process node

  ```bash
  pnpm i --save-dev @types/node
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

- To reads your project's schema.prisma file and automatically generates the Prisma Client:

  ```bash
  pnpm prisma generate
  ```

- To run migrations database:

  ```bash
  pnpm prisma migrate dev
  ```

- To run prism with SQLite:

  ```bash
  pnpm prisma init --datasource-provider SQLite
  ```

- To browse a prism visual localhost:

  ```bash
  pnpm prisma studio
  ```
