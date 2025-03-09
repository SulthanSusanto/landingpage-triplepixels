# Build stage
FROM node:18.18.0-alpine AS builder

# Set the working directory
WORKDIR /app

# Copy package.json and lock file
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy the rest of the application code
COPY . .

# Build the Next.js app
RUN npm run build

# Production stage
FROM node:18.18.0-alpine AS runner

WORKDIR /app

# Copy only the built files from the builder stage
COPY --from=builder /app/.next .next
COPY --from=builder /app/node_modules node_modules
COPY --from=builder /app/package.json package.json
COPY --from=builder /app/public public

# Expose the Next.js app on port 3030
EXPOSE 3031

# Run the Next.js app in production mode on port 3031
CMD ["npm", "run", "start", "--", "-p", "3031"]
