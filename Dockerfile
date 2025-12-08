# Imagen base
FROM node:20-alpine

# Crear directorio
WORKDIR /app

# Copiar archivos
COPY package*.json ./
COPY prisma ./prisma
COPY . .

# Instalar dependencias
RUN npm install

# Generar cliente Prisma
RUN npx prisma generate

# Construir Next.js
RUN npm run build

# Exponer puerto
EXPOSE 3000

# Comando de inicio
CMD ["sh", "-c", "npx prisma migrate deploy && npm start"]