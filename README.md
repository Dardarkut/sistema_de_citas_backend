# Appointments CRUD App

Proyecto full stack con:
- React + Vite
- Node.js + Express
- Sequelize
- MySQL
- JWT + bcrypt

## Credenciales admin por defecto
- Username: `AdminUser`
- Password: `admin1`

## Estructura
- `backend/`
- `frontend/`
- `sql/schema.sql`

## 1) Base de datos
Ejecuta el script:

```sql
source sql/schema.sql;
```

O copia el contenido de `sql/schema.sql` en MySQL Workbench.

## 2) Backend
```bash
cd backend
cp .env.example .env
npm install
npm run start
```

Si querés crear el admin por script:
```bash
npm run seed:admin
```

## 3) Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## API principal
### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Usuario autenticado
- `GET /api/appointments/my`
- `POST /api/appointments/my`
- `PUT /api/appointments/my/:id`
- `PATCH /api/appointments/my/:id/cancel`
- `DELETE /api/appointments/my/:id`

### Admin
- `GET /api/users`
- `GET /api/appointments`
- `POST /api/appointments`
- `PUT /api/appointments/:id`
- `DELETE /api/appointments/:id`

## Nota
El backend usa `sequelize.sync()` además del script SQL. Si preferís un enfoque más formal, luego lo podés cambiar a migraciones.
