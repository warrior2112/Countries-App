# 🌍 Countries App - Prueba Técnica Next.js

Aplicación web para explorar países del mundo consumiendo la API pública de REST Countries.

## ✨ Características Implementadas

### Requisitos Mínimos ✅
- ✅ Página principal con listado de países (nombre, bandera, región, población)
- ✅ Búsqueda por nombre (case-insensitive)
- ✅ Filtro por región
- ✅ Rango de población (mínimo y máximo)
- ✅ Modal/popup con detalles del país (nombre oficial, capital, población, región, bandera)
- ✅ Ruta `/favorites` con países favoritos usando estado global (Zustand)

### Opcionales Implementados 🎯
- ✅ **Ordenar por nombre o población**: Se puede ordenar el listado alfabéticamente o por población
- ✅ **Persistir filtros**: Los favoritos se mantienen incluso al cerrar el navegador (localStorage)

## 🚀 Tecnologías Utilizadas

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** para estilos
- **Zustand** para estado global
- **ShadCN UI** para componentes (Dialog, Button, Input, Select, Card)
- **Lucide React** para iconos

## 📦 Instalación y Ejecución

### Prerrequisitos
- Node.js 18 o superior
- npm o yarn

### Pasos para ejecutar el proyecto

1. **Clonar el repositorio**
```bash
git clone <tu-repositorio>
cd countries-app
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Ejecutar en modo desarrollo**
```bash
npm run dev
```

4. **Abrir en el navegador**
```
http://localhost:3000
```

### Comandos disponibles

```bash
npm run dev      # Ejecutar en desarrollo
npm run build    # Compilar para producción
npm run start    # Ejecutar en producción
npm run lint     # Verificar código con ESLint
```

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── page.tsx              # Página principal con listado
│   ├── favorites/
│   │   └── page.tsx          # Página de favoritos
│   ├── layout.tsx            # Layout principal
│   └── globals.css           # Estilos globales
├── components/
│   ├── ui/                   # Componentes de ShadCN UI
│   ├── CountryCard.tsx       # Tarjeta de país
│   ├── CountryModal.tsx      # Modal con detalles
│   └── Navbar.tsx            # Barra de navegación
├── store/
│   └── useCountriesStore.ts  # Store de Zustand para favoritos
└── types/
    └── country.ts            # Tipos TypeScript
```

## 🎨 Funcionalidades

### Página Principal
- **Listado de países**: Muestra todos los países con su bandera, nombre, región y población
- **Búsqueda**: Campo de texto para buscar países por nombre
- **Filtros**:
  - Por región (África, América, Asia, Europa, Oceanía)
  - Por rango de población (mínimo y máximo)
- **Ordenamiento**: Por nombre alfabético o población (mayor a menor)
- **Modal de detalles**: Click en cualquier país para ver información completa
- **Favoritos**: Botón de corazón para añadir/quitar de favoritos

## 🔧 Configuración de ShadCN UI

Si necesitas añadir más componentes de ShadCN:

```bash
npx shadcn@latest add [nombre-componente]
```

## 📝 API Utilizada

- **Endpoint**: `https://restcountries.com/v3.1/all`
- **Campos**: `name`, `cca3`, `flags`, `region`, `population`, `capital`

## 🎯 Criterios de Evaluación Cumplidos

- ✅ Correcto consumo de API y manejo de estados
- ✅ Búsqueda y filtros funcionando perfectamente
- ✅ Código limpio y bien organizado
- ✅ UX responsive y modal usable
- ✅ Estado global con Zustand
- ✅ TypeScript para type safety

## 🌟 Características Adicionales

- **Responsive**: Funciona perfectamente en móvil, tablet y desktop
- **Loading states**: Indicadores de carga mientras se obtienen los datos
- **Error handling**: Manejo de errores en el fetch de datos
- **Persistencia**: Los favoritos se guardan en localStorage
- **Optimización**: Uso de useMemo para optimizar filtros
- **Accesibilidad**: Componentes accesibles de ShadCN UI

## 👨‍💻 Autor

Desarrollado como prueba técnica para posición de Practicante Web

## 📄 Licencia

Este proyecto es de uso libre para fines educativos.
