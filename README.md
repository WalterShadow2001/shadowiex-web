# SHADOWIEX Web

Pagina oficial de descargas de **SHADOWIEX v17.0** - Professional PC Toolkit Portable.

- **URL:** https://shadowiex.vercel.app
- **App:** https://github.com/WalterShadow2001/shadowiex

## Stack

- Pagina estatica (HTML + CSS + JS, sin framework)
- Vercel Functions (Node.js) en `/api`
- Turso (libSQL) para el contador de descargas en tiempo real

## Endpoints

| Ruta | Metodo | Descripcion |
|---|---|---|
| `/api/stats` | GET | Numero de descargas y ultima version |
| `/api/download` | POST | Registra una descarga (exe o ps1) y devuelve el total |
| `/api/exe` | GET | Redirige al asset del ultimo release (SHADOWIEX.exe portable) |
| `/api/ps1` | GET | Redirige al asset del ultimo release (Shadowiex.ps1) |

## Variables de entorno (Vercel)

- `TURSO_URL` - URL libsql de la base de datos
- `TURSO_DB_TOKEN` - token de autenticacion de la base de datos
