FROM node:14

WORKDIR /app

COPY . .

RUN yarn install \
  --prefer-offline \
  --frozen-lockfile \
  --non-interactive

RUN yarn build

ENV HOST 0.0.0.0
ENV PORT 3000
EXPOSE 3000

CMD [ "yarn", "start" ]