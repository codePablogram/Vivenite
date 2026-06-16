# VIVENITE — MASTER DESIGN DOCUMENT (MD v3.1 ENTERPRISE)
## Documento Maestro Oficial del Producto

Versión: 3.1
Estado: Definición Funcional Consolidada
Dominio: vivenite.com

---

# 1. VISIÓN

Vivenite es una plataforma tecnológica para la industria de la vida nocturna.

Conecta:

- Usuarios
- Locales
- Eventos
- Celebraciones
- Beneficios
- Embajadores
- Operación
- Vivenite

en un único ecosistema digital.

El objetivo es que una persona pueda decidir dónde salir, confirmar asistencia, asistir, obtener beneficios y generar comunidad desde una sola plataforma.

---

# 2. PRINCIPIO FUNDAMENTAL

El usuario no busca información.

El usuario decide dónde salir ahora.

Toda funcionalidad debe ayudar a responder:

¿Vale la pena ir esta noche?

---

# 3. ACTORES

## Usuario
Explora, confirma asistencia, participa en celebraciones, obtiene beneficios y evalúa experiencias.

## Dueño de Local
Administra su establecimiento, eventos, beneficios, carta y equipo.

## Embajador
Promociona establecimientos, invita usuarios y genera comunidad.

## Operación
Controla acceso, valida beneficios y opera eventos.

## Supervisor
Gestiona equipos operativos e incidencias.

## Vivenite
Administra, modera, soporta y analiza la plataforma.

---

# 4. PRODUCTOS DEL ECOSISTEMA

## App Mobile
React Native + Expo.

## Web Pública
vivenite.com

## Backoffice Interno
backoffice.vivenite.com

## API
api.vivenite.com

---

# 5. MÓDULO USUARIO

## Descubrimiento

- Home
- Mapa
- Búsqueda
- Landing Standard
- Landing Premium

## Eventos

- Mis Eventos
- Detalle Evento
- QR Evento
- Historial Eventos

## Beneficios

- Mis Beneficios
- QR Beneficio
- Historial Beneficios

## Celebraciones

- Mis Celebraciones
- Landing Celebración
- Detalle Celebración
- Invitados
- Compartir Celebración

## Reputación

- Puntuar Experiencia
- Gracias por tu Opinión

## Perfil

- Mi Perfil
- Editar Perfil
- Notificaciones
- Privacidad
- Ayuda
- Historial

---

# 6. HOME

Componentes:

- Hero dinámico
- Ubicación
- Búsqueda
- Categorías
- Mapa resumido
- Eventos destacados
- Beneficios destacados
- Locales populares

---

# 7. MAPA

Elemento central del descubrimiento.

Capas:

- Locales
- Eventos
- Beneficios
- Celebraciones

Filtros:

- Hoy
- Música
- Rooftop
- Bar
- Discoteca

---

# 8. LOCALES

## Standard

Información esencial.

## Premium

- Hero enriquecido
- Branding
- Ocupación
- Promociones destacadas
- Beneficios exclusivos

---

# 9. EVENTOS

Estados:

- Borrador
- Programado
- Activo
- Finalizado
- Cancelado

Características:

- Capacidad
- Confirmación
- QR
- Beneficios
- Equipo asignado
- Landing pública

---

# 10. BENEFICIOS

Tipos:

- Descuento
- 2x1
- Producto gratis
- Entrada liberada
- Personalizado

Reglas:

- Stock
- Vigencia
- Prioridad
- Máximo por usuario
- QR de canje

---

# 11. CELEBRACIONES

Pilar estratégico del producto.

## Componentes

- Festejado
- Invitados
- Beneficios
- Confirmaciones
- QR
- Historial

## Funciones

- Compartir
- Confirmar asistencia
- Beneficios exclusivos
- Landing pública

---

# 12. EMBAJADORES

## Perfil

- Datos
- Clubes activos
- Beneficios
- Métricas

## Herramientas

- Referidos
- Invitaciones
- QR incorporación

## Métricas

- Asistencias
- Conversiones
- Beneficios generados

---

# 13. DUEÑO DE LOCAL

## Dashboard

- KPIs
- Eventos
- Beneficios

## Gestión

- Carta
- Equipo
- Colaboradores
- Analytics

---

# 14. OPERACIÓN

## Acceso

- Escáner QR
- Validación entrada

## Barra

- Escáner beneficio
- Canje

## Supervisor

- Incidencias
- Auditoría
- Confirmaciones manuales

---

# 15. BACKOFFICE

## Roles

- Super Administrador
- Administrador
- Comercial
- Soporte
- Moderación

## Módulos

- Dashboard
- Locales
- Embajadores
- Celebraciones
- Eventos
- Beneficios
- Soporte
- Analytics
- Moderación
- Auditoría
- Usuarios Internos
- Roles
- Configuración

Total: 25 vistas definidas.

---

# 16. WEB PÚBLICA

Objetivo:

Permitir adquisición de usuarios y difusión.

## URLs

- vivenite.com/locales/[slug]
- vivenite.com/eventos/[slug]
- vivenite.com/celebraciones/[slug]

## Funciones

- SEO
- Social Sharing
- Deep Links
- Publicidad

---

# 17. ARQUITECTURA TÉCNICA

## Mobile

- React Native
- TypeScript
- Expo

## Web

- Next.js
- TypeScript

## Backend

- NestJS
- Node.js

## Base de Datos

- PostgreSQL

---

# 18. INFRAESTRUCTURA AWS

## Servicios

- Route53
- CloudFront
- ACM
- S3
- ECS Fargate
- ECR
- RDS PostgreSQL
- ElastiCache Redis
- SQS
- SES
- CloudWatch
- IAM
- WAF
- Secrets Manager

---

# 19. RESILIENCIA

## Redis

- Caché
- Rate limit
- Locks

## SQS

- Notificaciones
- Emails
- QR
- Analytics
- Auditoría

## Workers

Procesamiento asíncrono.

---

# 20. INTERNACIONALIZACIÓN

Idiomas iniciales:

- Español
- Inglés
- Portugués

Preparado para:

- Multi país
- Multi moneda
- Multi zona horaria

---

# 21. CODEX

Codex será utilizado como apoyo principal del desarrollo.

Todos los repositorios deberán incluir:

- README.md
- ARCHITECTURE.md
- CONVENTIONS.md
- PROMPTS.md
- TASKS.md
- .env.example

---

# 22. ESTRUCTURA DE REPOSITORIOS

vivenite/
- vivenite-app
- vivenite-web
- vivenite-backoffice
- vivenite-api
- vivenite-workers
- vivenite-infra
- vivenite-docs

---

# 23. ROADMAP TÉCNICO

1. MD Consolidado
2. Definición Técnica
3. Modelo de Datos
4. System Design
5. Frontend Mobile
6. Web Pública
7. Backoffice
8. Backend
9. Infraestructura AWS
10. Producción

---

# 24. ESTADO DEL PROYECTO

Definición funcional: 95%
UX/UI: 95%
Arquitectura: 75%

Pendiente:

- Modelo de Datos
- System Design
- API Contracts
- Desarrollo
