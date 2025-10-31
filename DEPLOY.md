# 🚀 Guía de Deployment a GitHub Pages

Esta guía te ayudará a desplegar tu PWA en GitHub Pages de forma automática.

## 📋 Pasos para el Deployment

### 1. Preparar el Repositorio en GitHub

1. **Crea un nuevo repositorio** en GitHub (si aún no lo tienes)
   - Ve a [github.com/new](https://github.com/new)
   - Elige un nombre para tu repositorio (ejemplo: `PWA`)

2. **Inicializa git en tu proyecto local** (si aún no lo has hecho):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   git push -u origin main
   ```

### 2. Habilitar GitHub Pages

1. Ve a tu repositorio en GitHub
2. Click en **Settings** (Configuración)
3. En el menú lateral, busca **Pages**
4. En **Source**, selecciona **GitHub Actions**
5. Guarda los cambios

### 3. Hacer el Primer Deployment

El workflow de GitHub Actions se ejecutará automáticamente cuando:
- Hagas push a la rama `main`
- O manualmente desde la pestaña **Actions** → **Deploy to GitHub Pages** → **Run workflow**

### 4. Verificar el Deployment

Una vez completado el workflow:
1. Ve a la pestaña **Actions** en tu repositorio
2. Verifica que el workflow se haya completado exitosamente (✓ verde)
3. Ve a **Settings** → **Pages** para ver la URL de tu sitio
4. Tu sitio estará disponible en: `https://TU_USUARIO.github.io/TU_REPOSITORIO/`

## 🔧 Configuración Automática

El proyecto ya está configurado para:
- ✅ Build automático con Vite
- ✅ Deploy automático a GitHub Pages
- ✅ Routing de SPA funcionando correctamente
- ✅ PWA funcionando con rutas relativas

## 📝 Notas Importantes

### Si tu repositorio está en la raíz de tu usuario:
Si el repositorio se llama igual que tu usuario (ejemplo: `usuario/usuario`), la URL será:
- `https://usuario.github.io/`

### Si tu repositorio tiene un nombre diferente:
Si el repositorio se llama diferente (ejemplo: `usuario/PWA`), la URL será:
- `https://usuario.github.io/PWA/`

El código ya está configurado para detectar automáticamente el nombre del repositorio y ajustar las rutas.

## 🐛 Solución de Problemas

### El sitio muestra una página en blanco
- Verifica que el workflow se haya completado exitosamente
- Limpia la caché del navegador (Ctrl+F5 o Cmd+Shift+R)
- Verifica que las rutas de los assets sean correctas

### Los logos no se ven
- Asegúrate de que todos los archivos en `/public/Custom/` estén en el repositorio
- Verifica que las rutas en el manifest.json sean correctas

### Errores 404 al navegar
- El archivo `404.html` debería redirigir correctamente
- Verifica que el base path esté configurado correctamente en `vite.config.ts`

## 🔄 Actualizaciones Futuras

Cada vez que hagas push a la rama `main`, el sitio se actualizará automáticamente. Solo necesitas:

```bash
git add .
git commit -m "Descripción de los cambios"
git push
```

¡Y listo! Tu PWA se actualizará automáticamente en GitHub Pages.

