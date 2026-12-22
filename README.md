# Inventory platform services

This repository contains six independently buildable TypeScript services. Each service owns its dependencies, compiler configuration, source, and Dockerfile. The sample data is in memory and resets when its service restarts.

## Services

| Service | Default port | Main routes |
| --- | ---: | --- |
| inventory-service | 3001 | `/health`, `/inventory` |
| product-service | 3002 | `/health`, `/products` |
| order-service | 3003 | `/health`, `/orders` |
| supplier-service | 3004 | `/health`, `/suppliers` |
| warehouse-service | 3005 | `/health`, `/warehouses` |
| notification-service | 3006 | `/health`, `/notifications` |

## Run a service locally

From the repository root, for example:

```sh
cd services/product-service
npm ci
npm run build
npm start
```

Use `npm run build` to compile TypeScript and `npm start` to run the compiled service. Set `PORT` to override the default port.

## Build a container

Run from the repository root, replacing `product-service` with any service directory:

```sh
docker build -t product-service -f services/product-service/Dockerfile services/product-service
docker run --rm -p 3002:3002 product-service
```

## CI artifacts

GitHub Actions builds all six services independently and uploads one `*-build` artifact per service. Download the compiled JavaScript from the Artifacts section of a workflow run.

## Layout

```text
services/
  <service-name>/
    src/server.ts
    package.json
    tsconfig.json
    Dockerfile
.github/workflows/ci.yaml
```
