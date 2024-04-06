FROM node:latest

RUN npm install

WORKDIR /submissionservice
COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 3000
CMD [ "npm", "start" ]
