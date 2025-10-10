

---

## Descripción

API en **Express** con **TypeScript** usando patrón **Singleton** para mantener una única instancia de la aplicación.  
Convivencia de **REST** y **GraphQL**, documentación con **Swagger (OpenAPI)** y persistencia con **Prisma ORM** sobre **SQLite**.

---

## Tecnologías

- Node.js, Express, TypeScript
- Prisma ORM + SQLite
- GraphQL (Apollo Server v5)
- Swagger (OpenAPI 3)
- Helmet y CORS

---

## Requerimientos

- Node.js 18 o superior
- npm o yarn

---

## Instalación y ejecución (local)

```bash
# Clonar el repositorio
git clone https://github.com/LaMildre/express-graphql-prisma-api.git
cd express-graphql-prisma-api

# Instalar dependencias
npm install

# Variables de entorno
cp .env.example .env

# Prisma generar cliente y crear base
npx prisma generate
npx prisma migrate dev --name init

# Poblar datos de ejemplo
npm run prisma:seed

# Ejecutar el proyecto en desarrollo
npm run dev

```
## Endpoints principales

### REST
- `GET /users/{id}`  
  Devuelve un usuario según el ID indicado.

### GraphQL
- Endpoint: `/graphql`
- Ejemplo de query:
  ```graphql
  query ($id: ID!) {
    user(id: $id) {
      id
      name
    }
  }
Variables:{ "id": 1 }

### Swagger
- Documentación interactiva: /docs
- Esquema JSON

## Restricción de dominio

El servicio solo acepta peticiones provenientes del dominio configurado en la variable de entorno ALLOWED_HOST.

Pruebas locales:
```
# Petición válida
curl.exe -H "Host: example.com" http://localhost:3000/users/1

# Petición bloqueada
curl.exe http://localhost:3000/users/1
```

La primera responde con el usuario solicitado, la segunda con error 403.

## Variables de entorno

Archivo `.env.example` incluido en el repositorio.

```env
DATABASE_URL="file:./dev.db"
ALLOWED_HOST=example.com
PORT=3000
```

## Evidencias de funcionamiento

A continuación se muestran algunas capturas que demuestran el correcto funcionamiento de la API en sus diferentes componentes.

### Swagger UI
Muestra la documentación interactiva generada automáticamente con Swagger.
![Swagger UI](docs/swagger.png)

### GraphQL
Consulta realizada en Apollo Sandbox con la query `user(id: 1)` devolviendo datos desde Prisma.
![GraphQL Query](docs/graphql.png)

### Restricción de dominio
Ejemplo de la validación de dominio, donde solo se permite tráfico desde el host configurado en `.env`.
![Host Guard](docs/host-guard.png)

![Host Guard bloquea](docs/host-guard-1.png)


## Autor

Mildred Moreno


