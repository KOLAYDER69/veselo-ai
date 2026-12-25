# syntax=docker/dockerfile:1

FROM node:22-alpine

WORKDIR /app
ENV NODE_ENV=production

COPY packages/veselo-mcp/package.json packages/veselo-mcp/index.mjs ./packages/veselo-mcp/
COPY glama.json LICENSE ./

USER node
ENTRYPOINT ["node", "packages/veselo-mcp/index.mjs"]
