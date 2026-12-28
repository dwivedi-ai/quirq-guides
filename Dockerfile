FROM node:24-alpine
WORKDIR /app
COPY package.json site.config.json build.mjs serve.mjs ./
COPY guides ./guides
COPY media ./media
COPY src ./src
RUN node build.mjs
ENV HOST=0.0.0.0 PORT=8080
EXPOSE 8080
USER node
CMD ["node", "serve.mjs"]
