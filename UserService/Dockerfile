FROM node:latest

WORKDIR /userservice
COPY . .
RUN npm install

EXPOSE 3000
CMD [ "npm", "start" ]