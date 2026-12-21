# MoveTrack 1.0

Prototipo inicial de seguimiento deportivo para iPhone 14 Plus. Código fuente para un repositorio **privado** de GitHub.

## Incluido
- Inicio con totales de actividad.
- Entrenamiento: caminar, correr, ciclismo y senderismo.
- GPS **solo en primer plano**, cronómetro, pausa, distancia y ritmo.
- Historial local, eliminación y estadísticas de los últimos siete días.
- Acceso a Spotify (sin control de reproducción).

## No incluido todavía
- Mapa visual de Google Maps, rutas guiadas, GPS con pantalla bloqueada.
- Lectura de HealthKit / Apple Salud y pulsaciones del MEVADEN MD52.
- Sincronización en la nube y control de Spotify mediante API.

## Arranque
1. Instala Node.js LTS y Git en tu ordenador.
2. Descomprime el proyecto y abre una terminal en su carpeta.
3. Ejecuta `npm install` y después `npx expo start`.
4. Para probar las pantallas, utiliza Expo Go en el iPhone, escaneando el QR. El GPS solo se registra mientras la app permanece abierta. Para funciones nativas futuras se necesitará una compilación de desarrollo de iOS.
5. Si npm informa de incompatibilidades de versiones, ejecuta `npx expo install --fix` y luego `npx expo-doctor`.

## Subir a GitHub
Crea un repositorio **privado** llamado `movetrack-ios` en GitHub (sin README inicial). Desde la carpeta del proyecto:

```sh
git init
git add .
git commit -m "MoveTrack 1.0: prototipo inicial"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/movetrack-ios.git
git push -u origin main
```

Sustituye `TU_USUARIO` por tu usuario de GitHub. No publiques archivos `.env`, claves, ni datos personales de ubicación.

## Limitaciones técnicas
- El GPS se detiene al cerrar o suspender la aplicación; no se garantiza continuidad con pantalla bloqueada.
- La pausa detiene la acumulación de tiempo y distancia. La distancia usa puntos GPS filtrados por precisión y velocidad, pero aún no aplica un algoritmo avanzado de suavizado.
- No se solicita acceso a Apple Salud todavía. Los permisos de FitCloudPro no garantizan pulsaciones disponibles en tiempo real.
- La persistencia usa AsyncStorage; para una versión de producción conviene almacenamiento transaccional y recuperación de sesiones interrumpidas.
