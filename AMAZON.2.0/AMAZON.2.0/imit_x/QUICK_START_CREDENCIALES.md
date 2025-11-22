# ✅ GUÍA RÁPIDA DE INICIO - Amazon 2.0

## 🚀 EN 30 SEGUNDOS

1. **Abre:** http://localhost:5173
2. **Email:** `cliente@example.com`
3. **Contraseña:** `123456`
4. **Rol:** Cliente
5. **¡Listo!**

---

## 📋 CREDENCIALES

### Clientes
- `cliente@example.com` | `123456`

### Vendedores
- `vendedor@example.com` | `123456`

---

## 🐛 Troubleshooting Rápido

### ❌ "Error del servidor" o problemas de conexión
1. Verifica que el backend esté corriendo: `cd server && npm run dev`
2. Revisa el archivo `.env` en `server/`:
	```env
	DB_HOST=localhost
	DB_PORT=3306
	DB_USER=root
	DB_PASSWORD=12345
	DB_NAME=amazon
	PORT=4000
	```
3. Asegúrate de que MySQL esté iniciado y la base de datos `amazon` exista:
	```sql
	SHOW DATABASES;
	USE amazon;
	SHOW TABLES;
	```
4. Si cambiaste la contraseña de MySQL, actualízala en `.env`.
5. Revisa la consola del backend para mensajes de error detallados.

---

## 📱 URLs

- **App:** http://localhost:5173
- **Backend:** http://localhost:4000
- **Productos:** http://localhost:5173/productos
- **Config:** http://localhost:5173/configuracion

---

## ✨ FEATURES

✅ Autenticación completa  
✅ Catálogo con filtros  
✅ Carrito funcional  
✅ Checkout de 4 pasos  
✅ Panel de vendedor  
✅ Configuración de cuenta  
✅ Persistencia de sesión  

---

**¡A Disfrutar!** 🎉
