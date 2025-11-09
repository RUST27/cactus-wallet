# 🌐 Configurar Acceso desde la Red - Cactus Wallet

## 📋 Pasos para Permitir Acceso desde Otras Máquinas

### 1. Configurar el Firewall de Windows

Tienes dos opciones:

#### Opción A: Usar el Script Automático (Recomendado)

1. Abre PowerShell **como Administrador** (clic derecho → Ejecutar como administrador)
2. Navega a la carpeta del proyecto:
   ```powershell
   cd "C:\Users\braum\OneDrive\Documents\hack\cactus-wallet"
   ```
3. Ejecuta el script:
   ```powershell
   .\configurar-firewall.ps1
   ```

#### Opción B: Configuración Manual del Firewall

1. Abre el **Firewall de Windows Defender**:
   - Presiona `Win + R`
   - Escribe: `wf.msc` y presiona Enter

2. Crea una nueva regla de entrada:
   - Clic en "Reglas de entrada" → "Nueva regla..."
   - Selecciona "Puerto" → Siguiente
   - Selecciona "TCP" y "Puertos locales específicos"
   - Ingresa: `3000` → Siguiente
   - Selecciona "Permitir la conexión" → Siguiente
   - Marca todas las opciones (Dominio, Privada, Pública) → Siguiente
   - Nombre: `Cactus Wallet API - Puerto 3000` → Finalizar

### 2. Obtener tu IP Local

Tu IP local es: **192.168.1.184**

Para verificar tu IP en cualquier momento, ejecuta:
```powershell
ipconfig | findstr /i "IPv4"
```

### 3. Iniciar el Servidor

```bash
npm run start:dev
```

Cuando el servidor inicie, verás en la consola todas las URLs disponibles, incluyendo tu IP local.

### 4. Probar desde Otra Máquina

#### Desde un Navegador:
- **Swagger UI:** `http://192.168.1.184:3000/api`
- **API Base:** `http://192.168.1.184:3000`

#### Desde Postman, cURL o cualquier cliente HTTP:

**Registrar Usuario:**
```http
POST http://192.168.1.184:3000/auth/register
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123",
  "nombre": "Juan",
  "apellidoPaterno": "Pérez",
  "apellidoMaterno": "García",
  "curp": "PEGJ850101HDFRRN01",
  "rfc": "PEGJ850101ABC",
  "telefono": "5551234567"
}
```

**Login:**
```http
POST http://192.168.1.184:3000/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

### 5. Verificar que Funciona

#### Desde la misma máquina:
```bash
curl http://localhost:3000
```

#### Desde otra máquina en la misma red:
```bash
curl http://192.168.1.184:3000
```

Si ambos funcionan, ¡está todo configurado correctamente!

## 🔒 Consideraciones de Seguridad

### ⚠️ IMPORTANTE para Producción:

1. **Cambiar el JWT_SECRET** en el archivo `.env` por una clave segura
2. **Limitar CORS** a dominios específicos en lugar de `origin: true`
3. **Usar HTTPS** en producción
4. **Configurar rate limiting** para prevenir ataques de fuerza bruta
5. **Considerar usar un proxy reverso** (nginx, Apache) para producción

### Para Desarrollo Local:

La configuración actual es adecuada para desarrollo y pruebas en tu red local.

## 🐛 Solución de Problemas

### No puedo acceder desde otra máquina

1. **Verifica el firewall:**
   ```powershell
   Get-NetFirewallRule -DisplayName "Cactus Wallet*"
   ```
   Debe mostrar la regla como "Enabled"

2. **Verifica que el servidor esté escuchando en 0.0.0.0:**
   - Revisa los logs al iniciar el servidor
   - Debe mostrar tu IP local

3. **Verifica que ambas máquinas estén en la misma red:**
   ```powershell
   ipconfig
   ```
   Las primeras 3 partes de la IP deben ser iguales (ej: 192.168.1.x)

4. **Prueba desde la misma máquina primero:**
   ```bash
   curl http://192.168.1.184:3000
   ```

### El firewall bloquea las conexiones

Si el script no funciona, verifica que PowerShell tenga permisos de ejecución:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### No veo mi IP en los logs

- Asegúrate de estar conectado a una red (WiFi o Ethernet)
- Verifica con `ipconfig` que tengas una IP asignada
- Si usas VPN, puede que muestre la IP de la VPN

## 📱 Probar desde un Móvil

Si quieres probar desde tu teléfono:

1. Asegúrate de que tu teléfono esté en la misma red WiFi
2. Usa la IP que aparece en los logs del servidor
3. Accede a: `http://TU_IP:3000/api` desde el navegador del móvil

## 🌍 Acceso desde Internet (Opcional - Avanzado)

Para acceder desde fuera de tu red local, necesitarías:

1. **Configurar port forwarding** en tu router
2. **Obtener tu IP pública** (puede cambiar si no es estática)
3. **Configurar DNS dinámico** (opcional)
4. **Considerar usar un servicio como ngrok** para desarrollo:
   ```bash
   npm install -g ngrok
   ngrok http 3000
   ```

⚠️ **No recomendado para producción sin medidas de seguridad adicionales.**

---

## ✅ Checklist Rápido

- [ ] Firewall configurado (script o manual)
- [ ] Servidor iniciado con `npm run start:dev`
- [ ] IP local visible en los logs
- [ ] Prueba desde la misma máquina funciona
- [ ] Prueba desde otra máquina funciona
- [ ] Swagger accesible desde otra máquina

---

**Tu IP actual:** `192.168.1.184`  
**Puerto:** `3000`  
**URL Swagger:** `http://192.168.1.184:3000/api`

