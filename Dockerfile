
# Use Node.js official image
FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --omit=dev

# Copy application files
COPY src ./src
COPY public ./public

# Expose application port
EXPOSE 3000

# Set production environment
ENV NODE_ENV=production

# Start CampusConnect
CMD ["npm", "start"]
