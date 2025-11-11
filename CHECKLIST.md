# Agrigo Frontend - Checklist de Verificación

## ✅ Antes de Desplegar

### Configuración
- [ ] Variables de entorno configuradas correctamente
- [ ] URL del backend actualizada y funcional
- [ ] CORS configurado en el backend para el dominio de producción
- [ ] HTTPS habilitado (Vercel lo hace automáticamente)

### Testing
- [ ] Login funciona correctamente
- [ ] Registro de usuario funciona
- [ ] Rutas protegidas redirigen a login
- [ ] Dashboard muestra datos del usuario
- [ ] Logout funciona y limpia el token
- [ ] Navegación entre páginas funciona
- [ ] Responsive design en móvil
- [ ] Responsive design en tablet
- [ ] Responsive design en desktop

### Performance
- [ ] Build de producción sin errores: `npm run build`
- [ ] Tamaño del bundle optimizado (< 500KB ideal)
- [ ] Imágenes optimizadas (si las hay)
- [ ] Lazy loading implementado (para futuras páginas)

### SEO y Accesibilidad
- [ ] Meta tags configurados en index.html
- [ ] Title apropiado
- [ ] Favicon configurado
- [ ] Labels en todos los inputs
- [ ] Alt text en imágenes (cuando se agreguen)

### Seguridad
- [ ] Token JWT almacenado de forma segura
- [ ] No hay API keys expuestas en el código
- [ ] Variables de entorno no commiteadas
- [ ] HTTPS en producción
- [ ] Validación de formularios

### Código
- [ ] No hay console.logs innecesarios
- [ ] Código formateado y limpio
- [ ] TypeScript sin errores críticos
- [ ] ESLint sin errores críticos
- [ ] Comentarios donde sea necesario
- [ ] README actualizado

### Git
- [ ] .gitignore configurado correctamente
- [ ] .env no está en el repositorio
- [ ] Commits con mensajes descriptivos
- [ ] Branch main/master actualizado

## 📊 Métricas de Éxito

- **Tiempo de carga inicial**: < 3 segundos
- **Tiempo de respuesta de API**: < 1 segundo
- **Score de Lighthouse**: > 90
- **Compatibilidad**: Chrome, Firefox, Safari, Edge

## 🐛 Debugging

### Si el login no funciona:
1. Verifica la URL del backend en .env
2. Revisa la consola del navegador para errores
3. Verifica que el backend esté corriendo
4. Comprueba la configuración de CORS

### Si las rutas protegidas no funcionan:
1. Verifica que el token se esté guardando en localStorage
2. Comprueba que el interceptor de Axios esté funcionando
3. Revisa que el AuthContext esté envolviendo la app

### Si el build falla:
1. Elimina node_modules y reinstala: `rm -rf node_modules && npm install`
2. Limpia la caché de Vite: `rm -rf dist`
3. Verifica que no haya errores de TypeScript

## 🎉 Post-Despliegue

- [ ] Verificar que la aplicación cargue en producción
- [ ] Probar login en producción
- [ ] Verificar que todas las páginas funcionan
- [ ] Monitorear errores con herramientas como Sentry (opcional)
- [ ] Configurar analytics (opcional)
- [ ] Configurar dominio personalizado (opcional)

## 📝 Notas

- Backend URL: `http://backend-production-d8f8.up.railway.app`
- Frontend desplegado en: `[TU-URL].vercel.app`
- Documentación completa en: `README.md`
