# Imagen oficial de Playwright con navegadores y dependencias del SO preinstalados.
# La versión de la imagen DEBE coincidir con la de @playwright/test del proyecto.
FROM mcr.microsoft.com/playwright:v1.49.0-jammy

WORKDIR /app

# Capa de dependencias (cacheable): solo se reinstala si cambian los manifests.
COPY package.json package-lock.json ./
RUN npm ci

# Código fuente y configuración.
COPY . .

ENV CI=true
ENV BASE_URL=https://www.horizonteempresarial.com.mx

# Por defecto corre la suite smoke en chromium; sobreescribible al hacer `docker run`.
ENTRYPOINT ["npm", "run"]
CMD ["test:smoke", "--", "--project=chromium"]
