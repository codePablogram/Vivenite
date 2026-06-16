# VIVENITE — DEFINICIÓN TÉCNICA
Versión: 1.0 MVP Foundation

---

# 1. OBJETIVO

Este documento define la arquitectura técnica base de Vivenite.

Debe ser utilizado como fuente oficial para:

- Desarrollo Frontend
- Desarrollo Backend
- Infraestructura AWS
- Automatización con Codex
- Documentación GitHub
- Onboarding técnico
- Evolución futura del producto

---

# 2. VISIÓN TECNOLÓGICA

Vivenite se construirá como una plataforma global preparada para:

- Chile
- Latinoamérica
- Expansión internacional

La arquitectura debe soportar:

- Multi idioma
- Multi país
- Multi ciudad
- Múltiples zonas horarias
- Múltiples monedas
- Alta disponibilidad
- Escalabilidad horizontal

---

# 3. FRONTEND MOBILE

## Tecnología

- React Native
- TypeScript
- Expo
- React Query
- Axios
- Zustand (o Redux Toolkit)
- Firebase Cloud Messaging
- Google Maps SDK

## Plataformas

- iOS
- Android

## Estrategia

Una sola aplicación.

Roles:

- Usuario
- Dueño de Local
- Embajador
- Operación
- Supervisor

---

## Estructura

```text
vivenite-app/
├─ app/
├─ src/
│  ├─ components/
│  ├─ screens/
│  ├─ services/
│  ├─ mocks/
│  ├─ store/
│  ├─ hooks/
│  ├─ types/
│  ├─ theme/
│  ├─ constants/
│  └─ utils/
├─ assets/
├─ app.json
└─ package.json
```

---

# 4. WEB PÚBLICA

## Objetivo

Permitir compartir:

- Eventos
- Celebraciones
- Locales

Desde:

- Instagram
- TikTok
- WhatsApp
- Google
- QR físicos
- Campañas pagadas

## Tecnología

- Next.js
- TypeScript
- Tailwind CSS
- React Query
- Axios

## Dominio

```text
vivenite.com
```

## URLs

```text
vivenite.com/eventos/[slug]
vivenite.com/celebraciones/[slug]
vivenite.com/locales/[slug]
```

---

# 5. BACKOFFICE INTERNO

## Objetivo

Administración interna Vivenite.

Roles:

- Super Administrador
- Administrador
- Ejecutivo Comercial
- Soporte
- Moderación

## Tecnología

- Next.js
- TypeScript
- Tailwind CSS
- Shadcn UI
- React Query
- Axios

## Dominio

```text
backoffice.vivenite.com
```

---

# 6. BACKEND

## Tecnología

- NestJS
- Node.js
- TypeScript
- Prisma ORM
- JWT
- Swagger

## Dominio

```text
api.vivenite.com
```

## Módulos

- Auth
- Users
- Venues
- Events
- Benefits
- Celebrations
- Ambassadors
- Operations
- Notifications
- Analytics
- Audit
- Moderation
- Tickets

---

# 7. BASE DE DATOS

## Tecnología

- PostgreSQL

## Características

- Transaccional
- Normalizada
- Escalable
- Soporte multi idioma

Ejemplos:

```text
events
event_translations

venues
venue_translations

benefits
benefit_translations
```

---

# 8. WORKERS Y COLAS

## Tecnología

- NestJS
- AWS SQS
- Redis
- Docker

## Colas

```text
notifications
emails
qr
analytics
audit
metrics
```

Cada cola tendrá:

- Retry Policy
- Dead Letter Queue
- CloudWatch Alarm

---

# 9. ALMACENAMIENTO

## Tecnología

- Amazon S3
- CloudFront

## Uso

- Imágenes
- Videos
- Evidencias
- Logos
- Fotos de eventos
- Fotos de celebraciones

---

# 10. NOTIFICACIONES

## Tecnología

- Firebase Cloud Messaging
- Apple Push Notifications

## Tipos

- Push
- Email
- Sistema interno

---

# 11. EMAILS

## Tecnología

- Amazon SES

Uso:

- Bienvenida
- Recuperación contraseña
- Confirmaciones
- Beneficios
- Eventos

---

# 12. CACHE

## Tecnología

- Redis
- Amazon ElastiCache

Uso:

- Rate Limiting
- Caché consultas
- Locks
- Sesiones temporales

---

# 13. OBSERVABILIDAD

## Tecnología

- CloudWatch

Uso:

- Logs
- Métricas
- Alertas
- Monitoreo

---

# 14. INFRAESTRUCTURA AWS

## Servicios

- Route53
- ACM
- CloudFront
- S3
- ECS Fargate
- ECR
- RDS PostgreSQL
- ElastiCache Redis
- SQS
- SES
- CloudWatch
- IAM
- Secrets Manager
- WAF

---

# 15. MULTI IDIOMA

Definición obligatoria desde MVP.

Idiomas iniciales:

- Español
- Inglés
- Portugués

Aplicación:

- Mobile
- Web pública
- Backoffice
- Emails
- Notificaciones

---

# 16. CODEX

Codex será utilizado como apoyo principal de desarrollo.

Todos los repositorios deberán incluir:

```text
README.md
ARCHITECTURE.md
CONVENTIONS.md
PROMPTS.md
TASKS.md
.env.example
```

---

# 17. ESTRUCTURA GLOBAL

```text
vivenite/
├─ vivenite-app/
├─ vivenite-web/
├─ vivenite-backoffice/
├─ vivenite-api/
├─ vivenite-workers/
├─ vivenite-infra/
└─ vivenite-docs/
```

---

# 18. PRINCIPIOS DE ARQUITECTURA

- Mobile First
- API First
- Cloud Native
- Multi Idioma
- Escalable Mundialmente
- Observabilidad desde MVP
- Resiliencia mediante colas
- Monolito Modular inicialmente
- Preparado para futura separación a microservicios

---

# 19. ESTADO ACTUAL

Definición funcional: Completa

Definición UX/UI:
- Usuario
- Dueño
- Embajadores
- Operación
- Backoffice

Definición técnica:
- MVP Foundation Completa

Siguiente etapa:

- Modelo de Datos
- System Design
- Desarrollo Frontend
- Desarrollo Backend
- Infraestructura AWS
