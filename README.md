# 🐾 Mascota CRUD - Angular

## Instalar y correr

```bash
npm install
ng serve
```

## Instalar Bootstrap

```bash
npm install bootstrap
```

Agregar en `angular.json`:

```json
"styles": [
  "node_modules/bootstrap/dist/css/bootstrap.min.css",
  "src/styles.css"
],
"scripts": [
  "node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"
]
```

## Estructura

```
src/app/
├── components/
│   └── mascota/
│       ├── mascota.component.ts    ← lógica
│       ├── mascota.component.html  ← formulario + tabla
│       └── mascota.component.css   ← estilos
├── app.component.ts
├── app.config.ts
└── app.routes.ts
```

## Eliminar con Array.filter

```typescript
// https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
this.mascotas = this.mascotas.filter(m => m.id !== id);
```

## Subir a Vercel

```bash
# 1. Git
git init
git add .
git commit -m "crud mascotas angular"
git remote add origin https://github.com/TU_USUARIO/mascota-crud.git
git push -u origin main

# 2. Vercel: importar repo desde vercel.com
# Build Command: ng build
# Output Directory: dist/mascota-crud/browser
```
