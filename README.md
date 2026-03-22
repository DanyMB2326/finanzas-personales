# 💰 GastOS — Control de Gastos Personales

Stack: **React + Vite** · **Express + SQLite (WASM)**  
Funciona en Windows, Mac y Linux — **sin instalar bases de datos externas**.

---

## ⚡ Inicio rápido

### Requisito único
**Node.js 18+** → https://nodejs.org (descarga el instalador LTS)

### Pasos

```bash
# 1. Backend
cd server
npm install
npm run db:seed    # crea gastos.db con datos demo
npm run dev        # → http://localhost:3001

# 2. Frontend (nueva terminal)
cd client
npm install
npm run dev        # → http://localhost:5173
```

Abre **http://localhost:5173** en tu navegador 🚀

---

## 🗄 La base de datos

Se crea el archivo `server/gastos.db` automáticamente con `npm run db:seed`.  
Para verla visualmente: descarga **DB Browser for SQLite** en https://sqlitebrowser.org

```bash
npm run db:reset   # borra todo y recrea desde cero
```

---

## 🔌 API Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/health` | Estado del servidor |
| GET | `/api/transactions` | Listar (filtros: tipo, mes, año, categoría) |
| POST | `/api/transactions` | Crear transacción |
| PUT | `/api/transactions/:id` | Actualizar |
| DELETE | `/api/transactions/:id` | Eliminar |
| GET | `/api/categories` | Listar categorías |
| POST | `/api/categories` | Crear categoría |
| GET | `/api/stats/summary` | Balance / ingresos / gastos |
| GET | `/api/stats/by-category` | Gastos por categoría |
| GET | `/api/stats/monthly` | Evolución mensual 12 meses |
