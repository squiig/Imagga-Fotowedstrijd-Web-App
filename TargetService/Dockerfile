FROM node:latest

WORKDIR /targetservice
COPY . .
RUN npm install

EXPOSE 3000
CMD [ "npm", "start" ]