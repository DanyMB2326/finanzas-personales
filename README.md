# 💰 GastOS — Control de Gastos Personales

Stack: **React + Vite** · **Express.js** · **SQLite / Turso**

---

## 🖥 Desarrollo local

```bash
# Terminal 1 — Backend
cd server
npm install
npm run db:seed    # crea gastos.db con datos de ejemplo
npm run dev        # → http://localhost:3001

# Terminal 2 — Frontend
cd client
npm install
npm run dev        # → http://localhost:5173
```

---

## 🚀 Deploy en producción (Netlify + Render + Turso)

### Paso 1 — Crear base de datos en Turso (gratis)

1. Instala la CLI de Turso:
   ```bash
   # Windows (PowerShell como administrador)
   winget install turso

   # Mac
   brew install tursodatabase/tap/turso
   ```

2. Crea tu cuenta y base de datos:
   ```bash
   turso auth signup         # Crea cuenta
   turso db create gastos    # Crea la BD
   turso db show gastos      # Copia la URL (libsql://...)
   turso db tokens create gastos  # Copia el token
   ```

3. Carga los datos iniciales:
   ```bash
   cd server
   # Crea un .env temporal con tus credenciales de Turso:
   TURSO_URL=libsql://gastos-xxx.turso.io
   TURSO_TOKEN=eyJh...

   npm run db:seed   # Crea las tablas en Turso
   ```

---

### Paso 2 — Subir el código a GitHub

1. Crea un repositorio en https://github.com/new
2. En tu carpeta del proyecto:
   ```bash
   cd C:\Users\danym\Downloads\gastos
   git init
   git add .
   git commit -m "GastOS v1.0"
   git remote add origin https://github.com/TU_USUARIO/gastos.git
   git push -u origin main
   ```

---

### Paso 3 — Deploy del Backend en Render

1. Ve a https://render.com → **New → Web Service**
2. Conecta tu repositorio de GitHub
3. Configura:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free

4. En **Environment Variables** agrega:
   | Key | Valor |
   |-----|-------|
   | `NODE_ENV` | `production` |
   | `TURSO_URL` | `libsql://gastos-xxx.turso.io` |
   | `TURSO_TOKEN` | `eyJh...` (tu token) |
   | `CLIENT_URL` | *(déjalo vacío por ahora, lo actualizas después)* |

5. Click **Deploy** → espera ~2 minutos
6. **Copia la URL** que te da Render: `https://gastos-api-xxxx.onrender.com`

---

### Paso 4 — Deploy del Frontend en Netlify

1. Ve a https://netlify.com → **Add new site → Import from Git**
2. Selecciona tu repositorio de GitHub
3. Netlify detecta el `netlify.toml` automáticamente ✅
4. En **Environment variables** antes de hacer deploy agrega:
   | Key | Valor |
   |-----|-------|
   | `VITE_API_URL` | `https://gastos-api-xxxx.onrender.com` |

5. Click **Deploy site**
6. **Copia tu URL de Netlify:** `https://gastos-app-xxxx.netlify.app`

---

### Paso 5 — Conectar frontend ↔ backend

1. Vuelve a Render → tu servicio → **Environment**
2. Actualiza `CLIENT_URL` con tu URL de Netlify:
   ```
   CLIENT_URL=https://gastos-app-xxxx.netlify.app
   ```
3. Render redeploya automáticamente ✅

---

## 🔌 API Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/health` | Estado del servidor |
| GET | `/api/transactions` | Listar movimientos |
| POST | `/api/transactions` | Crear movimiento |
| PUT | `/api/transactions/:id` | Actualizar |
| DELETE | `/api/transactions/:id` | Eliminar |
| GET | `/api/categories` | Listar categorías |
| GET | `/api/stats/summary` | Balance / ingresos / gastos |
| GET | `/api/stats/by-category` | Gastos por categoría |
| GET | `/api/stats/monthly` | Evolución mensual 12 meses |

---

## 🗂 Estructura

```
gastos/
├── .gitignore
├── netlify.toml          ← config automática de Netlify
├── render.yaml           ← config automática de Render
│
├── server/               ← Express + @libsql/client
│   ├── .env.example      ← copia a .env y rellena
│   ├── server.js
│   ├── scripts/seed.js
│   └── src/
│       ├── config/database.js   ← auto-detecta local vs Turso
│       ├── models/
│       ├── controllers/
│       ├── routes/
│       └── middleware/
│
└── client/               ← React + Vite
    ├── .env.example      ← copia a .env.production en Netlify
    └── src/
        ├── services/api.js   ← usa VITE_API_URL en producción
        ├── hooks/
        ├── components/
        └── pages/
```
