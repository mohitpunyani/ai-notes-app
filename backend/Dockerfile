# Use Node 18 image
FROM node:20-alpine

# Create working folder
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Expose the port
EXPOSE 5000

# Start the server
CMD ["npm", "start"]