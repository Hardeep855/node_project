#use the official node.js image
FROM node:18-alpine(last pushed 8 months ago)

#set the working directory
WORKDIR /

#copy the package.json contents
COPY package*.json ./

#install the dependencies
RUN npm install

#copy the rest of the application code
COPY . .

#expose the port for the container/app to run on
EXPOSE 3000

#start the application
CMD ["node", "app.js"]