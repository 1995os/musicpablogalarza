# MusicStream Pro - Expo

Una aplicación de música moderna y elegante construida con **Expo** y React Native, que ofrece una experiencia de usuario similar a Spotify con funcionalidades completas de reproducción de música.

## 🎵 Características

- **Reproductor de música completo** con controles de play/pause, siguiente/anterior
- **Navegación por pestañas** con pantallas de Inicio, Búsqueda y Biblioteca
- **Búsqueda en tiempo real** de canciones, artistas y géneros
- **Mini reproductor** que se mantiene visible mientras navegas
- **Pantalla de reproductor completa** con controles avanzados
- **Diseño moderno** con tema oscuro y animaciones suaves
- **Reproducción de audio** con Expo AV
- **Compatible con Expo Go** para pruebas rápidas

## 🚀 Instalación y Ejecución

### Prerrequisitos

- Node.js (v16 o superior)
- Expo CLI: `npm install -g @expo/cli`
- Expo Go app en tu teléfono (iOS/Android)

### Pasos de instalación

1. **Instala las dependencias**
   ```bash
   npm install
   ```

2. **Inicia el servidor de desarrollo**
   ```bash
   npx expo start
   ```

3. **Escanea el código QR con Expo Go**
   - **Android**: Abre Expo Go y escanea el QR
   - **iOS**: Usa la cámara del iPhone para escanear el QR

## 📱 Comandos Disponibles

```bash
# Iniciar servidor de desarrollo
npx expo start

# Iniciar en Android
npx expo start --android

# Iniciar en iOS
npx expo start --ios

# Iniciar en web
npx expo start --web

# Construir para producción
npx expo build:android
npx expo build:ios
```

## 🎵 Funcionalidades

### 🏠 Pantalla de Inicio
- Canciones reproducidas recientemente
- Tendencias musicales
- Recomendaciones personalizadas

### 🔍 Pantalla de Búsqueda
- Búsqueda en tiempo real
- Exploración por géneros
- Resultados filtrados

### 📚 Pantalla de Biblioteca
- Estadísticas de tu música
- Lista completa de canciones
- Reproducción aleatoria

### 🎵 Reproductor
- Controles completos de reproducción
- Barra de progreso interactiva
- Control de volumen
- Animación de portada giratoria

## 🛠️ Tecnologías Utilizadas

- **Expo** - Framework de desarrollo
- **React Native** - Framework principal
- **TypeScript** - Tipado estático
- **React Navigation** - Navegación entre pantallas
- **Expo AV** - Reproducción de audio
- **Expo Vector Icons** - Iconografía
- **Expo Linear Gradient** - Gradientes
- **React Native Slider** - Controles deslizantes
- **Context API** - Gestión de estado global

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── SongCard.tsx    # Tarjeta de canción
│   ├── SongItem.tsx    # Elemento de lista de canción
│   ├── MiniPlayer.tsx  # Reproductor mini
│   ├── SearchBar.tsx   # Barra de búsqueda
│   └── GenreCard.tsx   # Tarjeta de género
├── screens/            # Pantallas principales
│   ├── HomeScreen.tsx  # Pantalla de inicio
│   ├── SearchScreen.tsx # Pantalla de búsqueda
│   ├── LibraryScreen.tsx # Pantalla de biblioteca
│   └── PlayerScreen.tsx # Pantalla de reproductor
├── context/            # Contexto global
│   └── MusicContext.tsx # Contexto de música
└── types/              # Tipos TypeScript
    └── navigation.ts   # Tipos de navegación
```

## 🎨 Diseño

La aplicación utiliza un tema oscuro moderno con:
- Colores principales: Negro (#000000), Gris oscuro (#1F2937), Verde (#10B981)
- Tipografía clara y legible
- Animaciones suaves y transiciones
- Diseño responsive para diferentes tamaños de pantalla

## 🎵 Música de Ejemplo

Las canciones incluidas son:
- Radio Void - Chill Electronic
- Lights - Ambient Relaxing  
- Crystal Dancefloor - Electronic Dance
- Alex Chill - Alex McCulloch

## 📱 Compatibilidad

- ✅ **iOS** - Compatible con iOS 11+
- ✅ **Android** - Compatible con Android 6+
- ✅ **Expo Go** - Funciona perfectamente en Expo Go
- ✅ **Web** - También funciona en navegadores web

## 🚀 Ventajas de usar Expo

- **Desarrollo rápido** - No necesitas configurar Android Studio o Xcode
- **Hot reload** - Cambios instantáneos en tiempo real
- **Expo Go** - Prueba la app directamente en tu teléfono
- **Fácil distribución** - Comparte con un simple enlace
- **Actualizaciones OTA** - Actualiza la app sin pasar por las tiendas

---

¡Disfruta de tu nueva aplicación de música con Expo! 🎶✨