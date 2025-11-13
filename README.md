# Easy Track Bills

Una aplicación sencilla de React Native con Expo para rastrear tus gastos.

## Características

- **Registro Rápido de Gastos**: Botón simple para agregar gastos
- **Captura de Recibos**: Toma fotos de tus recibos o selecciona desde la galería
- **Entrada Manual**: Escribe el monto y descripción del gasto fácilmente
- **Analytics**: Panel de estadísticas para visualizar tus gastos
- **Almacenamiento Local**: Tus datos se guardan de forma segura en tu dispositivo

## Instalación

1. Clona el repositorio:
```bash
git clone <tu-repositorio>
cd easy-track-bills
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia la aplicación:
```bash
npm start
```

## Uso

### Ejecutar en diferentes plataformas:

- **Android**: `npm run android`
- **iOS**: `npm run ios` (requiere macOS)
- **Web**: `npm run web`

### Funcionalidades principales:

1. **Pantalla de Gastos** (💰):
   - Ver todos tus gastos registrados
   - Eliminar gastos con un toque
   - Botón grande para agregar nuevos gastos

2. **Agregar Gasto**:
   - Tomar foto del recibo con la cámara
   - Seleccionar imagen desde la galería
   - Ingresar descripción y monto
   - Guardar fácilmente

3. **Pantalla de Analytics** (📊):
   - Total gastado
   - Promedio por gasto
   - Gastos de hoy, esta semana y este mes
   - Estadísticas generales

## Tecnologías Utilizadas

- React Native
- Expo
- React Navigation (Bottom Tabs + Stack)
- Expo Image Picker (para cámara y galería)
- AsyncStorage (para almacenamiento local)

## Estructura del Proyecto

```
easy-track-bills/
├── App.js                      # Punto de entrada y configuración de navegación
├── src/
│   ├── screens/
│   │   ├── HomeScreen.js       # Pantalla principal con lista de gastos
│   │   ├── AddExpenseScreen.js # Pantalla para agregar gastos
│   │   └── AnalyticsScreen.js  # Pantalla de estadísticas
│   └── utils/
│       └── storage.js          # Utilidades de almacenamiento
├── assets/                     # Recursos (imágenes, fuentes, etc.)
└── package.json
```

## Permisos Requeridos

La aplicación solicitará permisos para:
- **Cámara**: Para tomar fotos de recibos
- **Galería**: Para seleccionar imágenes existentes

## Licencia

MIT
