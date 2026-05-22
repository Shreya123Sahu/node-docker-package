FROM node:20

WORKDIR /node-docker-app

COPY . .

RUN npm install

CMD [ "node" ,"server.js","--","--host" ]



