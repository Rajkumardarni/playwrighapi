FROM mcr.microsoft.com/playwright:v1.49.0-jammy

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npx playwright install --with-deps

# Run tests only (no report serving)
CMD ["npx", "playwright", "test", "--reporter=html"]

