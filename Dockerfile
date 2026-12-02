FROM node:22-alpine
WORKDIR /tool
COPY cli.cjs score.js ./
USER node
ENTRYPOINT ["node","cli.cjs"]
