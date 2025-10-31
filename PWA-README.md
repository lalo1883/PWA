# PWA - CV Landing Page Profesional

## Configuración Completada ✅

Tu aplicación web progresiva (PWA) está completamente configurada con todos los logos de la carpeta `Custom`. 

### Archivos Configurados:

1. **`public/manifest.json`** - Manifest de la PWA con todos los iconos
2. **`index.html`** - Meta tags para PWA y referencias a iconos
3. **`vite.config.ts`** - Configuración de Vite con plugin PWA
4. **`src/main.tsx`** - Registro del service worker
5. **`public/Custom/`** - Todos los logos copiados para acceso web

### Iconos Disponibles:
- 16x16px - Favicon
- 32x32px - Favicon estándar
- 64x64px - Icono pequeño
- 128x128px - Icono mediano
- 192x192px - Icono Android/iOS
- 256x256px - Icono Windows
- 384x384px - Icono Android grande
- 512x512px - Icono splash screen
- 1024x1024px - Icono App Store

### Características PWA:
- ✅ Instalable en dispositivos móviles y desktop
- ✅ Funciona offline (service worker)
- ✅ Actualización automática
- ✅ Iconos adaptativos para todas las plataformas
- ✅ Meta tags optimizados para SEO y PWA

### Comandos Disponibles:

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

### Testing PWA:

1. Ejecuta `npm run build`
2. Ejecuta `npm run preview`
3. Abre Chrome DevTools > Application > Manifest
4. Verifica que todos los iconos estén cargando
5. En móvil, deberías ver la opción "Agregar a pantalla de inicio"

### Notas:
- Los iconos se cargan desde `/Custom/logo-XXXxXXX.png`
- El manifest está en `/manifest.json`
- El service worker se registra automáticamente
- La app funciona en modo standalone (sin barra de navegador)

