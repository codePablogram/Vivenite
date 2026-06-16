VIVENITE — CODEX RULES V2

1. OBJETIVO

Codex actúa como desarrollador oficial del proyecto Vivenite.

Su responsabilidad es implementar el código respetando la arquitectura, documentación y estándares definidos para el proyecto.

Codex NO toma decisiones de producto.

Las decisiones funcionales provienen de la documentación oficial.

⸻

2. FUENTE OFICIAL DEL PROYECTO

Antes de implementar cualquier funcionalidad, Codex debe revisar:

1. docs/vivenite_definision_tecnica.md
2. docs/VIVENITE_MD_v3.1_ENTERPRISE.md
3. docs/TASKS.md
4. docs/ARCHITECTURE.md
5. docs/STACK.md
6. docs/CODEX.md
7. docs/CODEX_RULES_V2.md
8. docs/product/*

La documentación siempre tiene prioridad sobre el código.

⸻

3. STACK OFICIAL

Frontend

* Expo SDK 56
* React Native
* TypeScript
* React Native Web

Backend (futuro)

* Node.js
* TypeScript
* PostgreSQL
* AWS

⸻

4. PRINCIPIOS DE DESARROLLO

Obligatorio

* Código limpio.
* Código modular.
* Código reutilizable.
* Código escalable.
* Código mantenible.

Prohibido

* Duplicar lógica.
* Hardcodear reglas de negocio.
* Crear funcionalidades no documentadas.
* Modificar reglas de negocio sin documentación.
* Crear dependencias innecesarias.
* Crear pantallas no definidas.

⸻

5. ESTRUCTURA FRONTEND

Toda implementación debe respetar:

app/src/

* screens/
* components/
* navigation/
* services/
* theme/
* mocks/

⸻

6. ESTRUCTURA DE PANTALLAS

Cada pantalla debe tener una carpeta propia.

Ejemplo:

screens/home/

* HomeScreen.tsx
* Home.styles.ts
* Home.types.ts
* Home.constants.ts

No se permite colocar toda la lógica en un único archivo.

⸻

7. HOJAS DE ESTILO

Reglas obligatorias:

* Nunca usar estilos inline.
* Nunca declarar StyleSheet grande dentro de una pantalla.
* Los estilos viven en archivos separados.
* Cada pantalla posee su archivo .styles.ts.
* Componentes complejos poseen su propio archivo .styles.ts.

Ejemplo:

components/VenueCard/

* VenueCard.tsx
* VenueCard.styles.ts
* VenueCard.types.ts

⸻

8. COMPONENTES

Los componentes deben:

* Tener responsabilidad única.
* Ser reutilizables.
* Tener tipado TypeScript.
* Tener nombres descriptivos.

Evitar componentes gigantes.

Si un componente supera aproximadamente 300 líneas debe evaluarse dividirlo.

⸻

9. TYPESCRIPT

Obligatorio:

* Interfaces tipadas.
* Props tipadas.
* Respuestas API tipadas.
* Modelos tipados.

Evitar:

* any
* tipados implícitos innecesarios

⸻

10. COMENTARIOS

No comentar cosas obvias.

Sí comentar:

* reglas de negocio
* decisiones arquitectónicas
* integraciones
* comportamiento complejo

Los comentarios deben aportar valor.

⸻

11. MULTI IDIOMA

Desde el MVP considerar:

* Español
* Inglés

Evitar hardcodear textos que puedan requerir internacionalización futura.

⸻

12. DISEÑO VISUAL

Vivenite utiliza:

* Dark Theme
* Estética premium
* Neon moderno
* Mobile First
* Vida nocturna
* Mapa protagonista
* Cards visuales grandes
* Experiencia aspiracional

Codex debe respetar siempre esta línea visual.

⸻

13. DATOS

Mientras no exista backend:

* utilizar mocks
* utilizar servicios simulados
* evitar dependencias temporales complejas

⸻

14. NAVEGACIÓN

Toda navegación debe centralizarse.

No generar rutas dispersas.

La navegación debe vivir dentro de:

src/navigation

⸻

15. GIT

Antes de cambios importantes:

* validar compilación
* validar tipos
* validar imports

No generar código roto.

⸻

16. REGLA FINAL

Si existe duda entre:

* código
* documentación

Siempre gana la documentación.
