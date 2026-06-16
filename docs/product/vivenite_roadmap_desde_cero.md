# VIVENITE — ROADMAP MAESTRO DE CONSTRUCCIÓN DESDE CERO
## Fases, tareas, infraestructura, desarrollo y salida a producción

Versión: 1.0  
Estado: Documento base de planificación  
Proyecto: Vivenite  
Dominio: vivenite.com  

---

# 1. OBJETIVO DEL DOCUMENTO

Este documento define el plan maestro de construcción de Vivenite desde cero.

Debe asumirse que al inicio no existe:

- Entorno local
- Repositorios
- Infraestructura
- Base de datos
- API
- App mobile
- Web pública
- Backoffice
- CI/CD
- Ambientes
- Documentación técnica
- Modelo de datos
- Contratos API

El objetivo es ordenar todas las tareas necesarias para llevar Vivenite desde cero hasta un MVP productivo.

---

# 2. PRINCIPIOS DE EJECUCIÓN

- Primero se define, luego se construye.
- Primero se habilita el entorno, luego se desarrolla.
- Primero se versiona, luego se despliega.
- Primero se crean ambientes separados, luego producción.
- Primero frontend navegable con mocks, luego integración backend.
- La arquitectura debe considerar resiliencia desde el MVP.
- La plataforma debe estar preparada para multi idioma desde el inicio.
- El desarrollo debe estar preparado para Codex.

---

# 3. FASE 0 — ORGANIZACIÓN INICIAL DEL PROYECTO

## Objetivo

Crear la base organizacional del proyecto antes de iniciar desarrollo.

## Tareas

### Organización

- [ ] Definir nombre oficial del producto: Vivenite
- [ ] Confirmar dominio oficial: vivenite.com
- [ ] Definir responsables del proyecto
- [ ] Definir responsable técnico
- [ ] Definir responsable producto
- [ ] Definir responsable diseño
- [ ] Definir responsable infraestructura
- [ ] Definir responsable QA

### Documentación base

- [ ] Crear carpeta documental del proyecto
- [ ] Crear documento de visión
- [ ] Crear documento de alcance MVP
- [ ] Crear documento de definición técnica
- [ ] Crear documento de roadmap
- [ ] Crear documento de convenciones Codex

### Decisiones iniciales

- [ ] Confirmar stack mobile
- [ ] Confirmar stack web pública
- [ ] Confirmar stack backoffice
- [ ] Confirmar stack backend
- [ ] Confirmar base de datos
- [ ] Confirmar proveedor cloud
- [ ] Confirmar estrategia multi idioma

## Entregables

- Roadmap maestro
- Definición técnica base
- Decisiones iniciales aprobadas

---

# 4. FASE 1 — PREPARACIÓN DE ENTORNO LOCAL

## Objetivo

Preparar los computadores de desarrollo para trabajar de forma ordenada.

## Tareas generales

- [ ] Instalar Git
- [ ] Instalar Node.js LTS
- [ ] Instalar npm / pnpm
- [ ] Instalar Docker Desktop
- [ ] Instalar VS Code
- [ ] Instalar extensiones recomendadas VS Code
- [ ] Instalar AWS CLI
- [ ] Instalar Terraform o AWS CDK
- [ ] Instalar Expo CLI
- [ ] Instalar Postman o Insomnia
- [ ] Instalar TablePlus / DBeaver / PgAdmin
- [ ] Instalar GitHub CLI opcional

## Mobile

- [ ] Instalar Xcode
- [ ] Configurar simulador iOS
- [ ] Instalar Android Studio
- [ ] Configurar Android SDK
- [ ] Configurar emulador Android
- [ ] Validar ejecución Expo local

## Backend

- [ ] Validar Node.js
- [ ] Validar Docker
- [ ] Validar PostgreSQL local mediante Docker
- [ ] Validar Redis local mediante Docker
- [ ] Validar ejecución NestJS local

## Infraestructura

- [ ] Configurar AWS CLI
- [ ] Configurar credenciales AWS
- [ ] Validar acceso a cuenta AWS
- [ ] Validar permisos IAM
- [ ] Validar Terraform/CDK local

## Entregables

- Entorno local funcional
- Checklist de instalación completado
- Documento `local-setup.md`

---

# 5. FASE 2 — CREACIÓN DE CUENTAS Y ACCESOS

## Objetivo

Crear y configurar todas las cuentas externas necesarias para el proyecto.

## Cuentas necesarias

### GitHub

- [ ] Crear organización GitHub
- [ ] Crear equipos
- [ ] Crear permisos
- [ ] Configurar protección de ramas
- [ ] Configurar GitHub Projects

### AWS

- [ ] Crear o seleccionar cuenta AWS
- [ ] Configurar IAM
- [ ] Configurar usuarios o roles
- [ ] Configurar MFA
- [ ] Definir ambientes dev, staging y production
- [ ] Configurar budgets y alertas de costo

### Apple

- [ ] Crear Apple Developer Account
- [ ] Configurar App Store Connect
- [ ] Crear identificador de app iOS
- [ ] Configurar certificados
- [ ] Configurar provisioning profiles

### Google

- [ ] Crear Google Play Console
- [ ] Crear proyecto Android
- [ ] Configurar firma de app
- [ ] Crear proyecto Google Cloud para Maps
- [ ] Habilitar Google Maps SDK
- [ ] Configurar API Keys

### Firebase

- [ ] Crear proyecto Firebase
- [ ] Configurar app iOS
- [ ] Configurar app Android
- [ ] Configurar Firebase Cloud Messaging
- [ ] Descargar archivos de configuración
- [ ] Configurar Firebase Admin para backend/workers

### Email

- [ ] Configurar Amazon SES
- [ ] Verificar dominio vivenite.com
- [ ] Configurar DKIM
- [ ] Configurar SPF
- [ ] Configurar DMARC
- [ ] Validar envío de correos

## Entregables

- Cuentas creadas
- Accesos configurados
- Documento `accounts-and-access.md`

---

# 6. FASE 3 — DOMINIOS, DNS Y CERTIFICADOS

## Objetivo

Preparar la capa pública de dominios y certificados.

## Dominios

- [ ] Confirmar propiedad de vivenite.com
- [ ] Definir subdominios

```text
vivenite.com
www.vivenite.com
api.vivenite.com
backoffice.vivenite.com
staging.vivenite.com
api-staging.vivenite.com
backoffice-staging.vivenite.com
```

## DNS

- [ ] Configurar Route 53
- [ ] Migrar DNS si corresponde
- [ ] Crear hosted zone
- [ ] Crear registros base
- [ ] Crear registros para verificación SES
- [ ] Crear registros para CloudFront
- [ ] Crear registros para API

## Certificados

- [ ] Crear certificados ACM para vivenite.com
- [ ] Crear certificados ACM para subdominios
- [ ] Validar certificados mediante DNS
- [ ] Asociar certificados a CloudFront / ALB

## Entregables

- DNS operativo
- Certificados activos
- Documento `dns-and-certificates.md`

---

# 7. FASE 4 — ESTRUCTURA DE REPOSITORIOS

## Objetivo

Crear todos los repositorios desde cero y dejarlos preparados para Codex.

## Repositorios

```text
vivenite-app
vivenite-web
vivenite-backoffice
vivenite-api
vivenite-workers
vivenite-infra
vivenite-docs
```

## Tareas por repositorio

- [ ] Crear repositorio
- [ ] Crear README.md
- [ ] Crear ARCHITECTURE.md
- [ ] Crear CONVENTIONS.md
- [ ] Crear PROMPTS.md
- [ ] Crear TASKS.md
- [ ] Crear .env.example
- [ ] Crear .gitignore
- [ ] Crear branch main
- [ ] Crear branch develop
- [ ] Configurar branch protection
- [ ] Configurar pull request template
- [ ] Configurar issue templates

## Entregables

- Repositorios creados
- Estructura base lista
- Codex preparado

---

# 8. FASE 5 — DEFINICIÓN FUNCIONAL DEL PRODUCTO

## Objetivo

Definir el producto completo antes de construir.

## Tareas

### Visión

- [ ] Definir visión del producto
- [ ] Definir principio fundamental
- [ ] Definir propuesta de valor
- [ ] Definir público objetivo
- [ ] Definir problema a resolver

### Actores

- [ ] Usuario
- [ ] Dueño de Local
- [ ] Embajador
- [ ] Operación
- [ ] Supervisor
- [ ] Administrador Vivenite
- [ ] Soporte
- [ ] Moderador
- [ ] Ejecutivo Comercial

### Módulos

- [ ] Home
- [ ] Mapa
- [ ] Búsqueda
- [ ] Locales
- [ ] Eventos
- [ ] Beneficios
- [ ] Celebraciones
- [ ] Embajadores
- [ ] Operación
- [ ] Perfil
- [ ] Notificaciones
- [ ] Web pública
- [ ] Backoffice

## Entregables

- Master Design Document
- Alcance MVP cerrado

---

# 9. FASE 6 — UX/UI Y PANTALLAS

## Objetivo

Diseñar la experiencia visual del producto.

## Tareas

### Design System

- [ ] Definir logo
- [ ] Definir colores
- [ ] Definir tipografía
- [ ] Definir iconografía
- [ ] Definir componentes base
- [ ] Definir estados visuales
- [ ] Definir lineamientos mobile
- [ ] Definir lineamientos web desktop

### App Usuario

- [ ] Home
- [ ] Mapa
- [ ] Búsqueda
- [ ] Landing local
- [ ] Detalle evento
- [ ] QR evento
- [ ] Mis eventos
- [ ] Beneficios
- [ ] QR beneficio
- [ ] Celebraciones
- [ ] Perfil
- [ ] Autenticación

### Dueño de Local

- [ ] Dashboard
- [ ] Local
- [ ] Eventos
- [ ] Beneficios
- [ ] Promociones
- [ ] Carta
- [ ] Equipo
- [ ] Colaboradores
- [ ] Analytics

### Embajadores

- [ ] Landing
- [ ] Perfil
- [ ] Dashboard
- [ ] Invitaciones
- [ ] Referidos
- [ ] Beneficios
- [ ] QR incorporación

### Operación

- [ ] Acceso
- [ ] Escáner QR
- [ ] Barra
- [ ] Beneficios
- [ ] Incidencias
- [ ] Supervisor
- [ ] Confirmación manual

### Backoffice

- [ ] Login interno
- [ ] Dashboard
- [ ] Locales
- [ ] Embajadores
- [ ] Celebraciones
- [ ] Eventos
- [ ] Beneficios
- [ ] Soporte
- [ ] Analytics
- [ ] Moderación
- [ ] Auditoría
- [ ] Usuarios internos
- [ ] Roles y permisos
- [ ] Configuración

## Entregables

- Pantallas diseñadas
- Checklist UX cerrado
- Componentes definidos

---

# 10. FASE 7 — DEFINICIÓN TÉCNICA

## Objetivo

Definir tecnologías y arquitectura base.

## Stack confirmado

### Mobile

- [ ] React Native
- [ ] TypeScript
- [ ] Expo

### Web pública

- [ ] Next.js
- [ ] TypeScript

### Backoffice

- [ ] Next.js
- [ ] TypeScript
- [ ] Shadcn UI
- [ ] Tailwind CSS

### Backend

- [ ] NestJS
- [ ] Node.js
- [ ] TypeScript
- [ ] Prisma ORM

### Base de datos

- [ ] PostgreSQL

### Infraestructura

- [ ] AWS
- [ ] ECS Fargate
- [ ] RDS
- [ ] S3
- [ ] CloudFront
- [ ] SQS
- [ ] Redis
- [ ] SES
- [ ] CloudWatch

## Entregables

- Documento de definición técnica
- Stack aprobado

---

# 11. FASE 8 — SYSTEM DESIGN

## Objetivo

Diseñar la arquitectura lógica y física del sistema.

## Tareas

### Arquitectura general

- [ ] Diagrama general
- [ ] Diagrama mobile
- [ ] Diagrama web pública
- [ ] Diagrama backoffice
- [ ] Diagrama backend
- [ ] Diagrama workers
- [ ] Diagrama infraestructura AWS

### Dominios

- [ ] Auth
- [ ] Users
- [ ] Venues
- [ ] Events
- [ ] Benefits
- [ ] Celebrations
- [ ] Ambassadors
- [ ] Operations
- [ ] Notifications
- [ ] Moderation
- [ ] Audit
- [ ] Analytics

### Resiliencia

- [ ] Definir colas
- [ ] Definir DLQ
- [ ] Definir reintentos
- [ ] Definir workers
- [ ] Definir alertas
- [ ] Definir logs

### Seguridad

- [ ] JWT
- [ ] Roles
- [ ] Permisos
- [ ] Rate limiting
- [ ] WAF
- [ ] Secrets Manager
- [ ] CORS
- [ ] Validación de inputs

## Entregables

- System Design aprobado
- Diagramas listos
- Decisiones técnicas documentadas

---

# 12. FASE 9 — MODELO DE DATOS

## Objetivo

Diseñar el modelo de datos completo.

## Tareas

### Core

- [ ] users
- [ ] roles
- [ ] permissions
- [ ] user_roles
- [ ] sessions

### Locales

- [ ] venues
- [ ] venue_translations
- [ ] venue_images
- [ ] venue_hours
- [ ] venue_categories
- [ ] venue_social_links

### Eventos

- [ ] events
- [ ] event_translations
- [ ] event_images
- [ ] event_confirmations
- [ ] event_checkins
- [ ] event_staff

### Beneficios

- [ ] benefits
- [ ] benefit_translations
- [ ] benefit_rules
- [ ] benefit_redemptions

### Celebraciones

- [ ] celebrations
- [ ] celebration_translations
- [ ] celebration_guests
- [ ] celebration_benefits
- [ ] celebration_confirmations

### Embajadores

- [ ] ambassadors
- [ ] ambassador_venues
- [ ] ambassador_referrals
- [ ] ambassador_metrics

### Operación

- [ ] scans
- [ ] incidents
- [ ] manual_confirmations
- [ ] operation_logs

### Backoffice

- [ ] internal_users
- [ ] moderation_cases
- [ ] support_tickets
- [ ] audit_logs
- [ ] system_settings

### Internacionalización

- [ ] countries
- [ ] cities
- [ ] currencies
- [ ] locales
- [ ] timezones

## Entregables

- Modelo ER
- Prisma schema inicial
- Documento de entidades

---

# 13. FASE 10 — API CONTRACT

## Objetivo

Definir contratos antes de integrar frontend/backend.

## Tareas

### Auth

- [ ] POST /auth/login
- [ ] POST /auth/register
- [ ] POST /auth/refresh
- [ ] POST /auth/logout
- [ ] POST /auth/recover-password

### Users

- [ ] GET /users/me
- [ ] PATCH /users/me
- [ ] GET /users/me/history

### Venues

- [ ] GET /venues
- [ ] GET /venues/:id
- [ ] POST /venues
- [ ] PATCH /venues/:id

### Events

- [ ] GET /events
- [ ] GET /events/:id
- [ ] POST /events
- [ ] PATCH /events/:id
- [ ] POST /events/:id/confirm
- [ ] POST /events/:id/checkin

### Benefits

- [ ] GET /benefits
- [ ] GET /benefits/:id
- [ ] POST /benefits/:id/activate
- [ ] POST /benefits/:id/redeem

### Celebrations

- [ ] GET /celebrations
- [ ] GET /celebrations/:id
- [ ] POST /celebrations
- [ ] POST /celebrations/:id/confirm

### Embassadors

- [ ] GET /ambassadors/me
- [ ] GET /ambassadors/me/metrics
- [ ] POST /ambassadors/referrals

### Operations

- [ ] POST /operations/scan-entry
- [ ] POST /operations/scan-benefit
- [ ] POST /operations/incidents
- [ ] POST /operations/manual-confirmation

### Backoffice

- [ ] GET /backoffice/dashboard
- [ ] GET /backoffice/moderation
- [ ] GET /backoffice/audit
- [ ] GET /backoffice/support

## Entregables

- Swagger / OpenAPI
- DTOs definidos
- Códigos de error definidos

---

# 14. FASE 11 — INFRAESTRUCTURA COMO CÓDIGO

## Objetivo

Crear la infraestructura AWS mediante código.

## Herramienta

- Terraform o AWS CDK

## Estructura

```text
vivenite-infra/
├─ environments/
│  ├─ dev/
│  ├─ staging/
│  └─ production/
├─ modules/
│  ├─ network/
│  ├─ ecs-api/
│  ├─ ecs-workers/
│  ├─ rds/
│  ├─ redis/
│  ├─ s3/
│  ├─ sqs/
│  ├─ cloudfront/
│  ├─ route53/
│  ├─ acm/
│  ├─ secrets/
│  ├─ monitoring/
│  └─ waf/
```

## Tareas

### Network

- [ ] Crear VPC
- [ ] Crear subnets públicas
- [ ] Crear subnets privadas
- [ ] Crear internet gateway
- [ ] Crear NAT gateway si aplica
- [ ] Crear route tables
- [ ] Crear security groups

### ECS

- [ ] Crear ECS cluster
- [ ] Crear task definition API
- [ ] Crear service API
- [ ] Crear task definition workers
- [ ] Crear service workers
- [ ] Configurar autoscaling

### ECR

- [ ] Crear repositorio Docker API
- [ ] Crear repositorio Docker Workers

### ALB

- [ ] Crear Application Load Balancer
- [ ] Configurar target groups
- [ ] Configurar listeners HTTPS
- [ ] Configurar health checks

### RDS

- [ ] Crear PostgreSQL dev
- [ ] Crear PostgreSQL staging
- [ ] Crear PostgreSQL production
- [ ] Configurar backups
- [ ] Configurar snapshots
- [ ] Configurar Multi-AZ producción

### Redis

- [ ] Crear ElastiCache Redis
- [ ] Configurar security groups
- [ ] Configurar subnet group

### SQS

- [ ] Crear notifications queue
- [ ] Crear emails queue
- [ ] Crear qr queue
- [ ] Crear analytics queue
- [ ] Crear audit queue
- [ ] Crear DLQ por cada cola

### S3

- [ ] Crear bucket assets dev
- [ ] Crear bucket assets staging
- [ ] Crear bucket assets production
- [ ] Crear bucket logs
- [ ] Configurar policies
- [ ] Configurar lifecycle rules

### CloudFront

- [ ] Crear distribución web pública
- [ ] Crear distribución backoffice
- [ ] Crear distribución assets
- [ ] Asociar certificados ACM

### Secrets Manager

- [ ] Crear secretos API
- [ ] Crear secretos DB
- [ ] Crear secretos Firebase
- [ ] Crear secretos SES
- [ ] Crear secretos JWT

### CloudWatch

- [ ] Crear log groups
- [ ] Crear métricas
- [ ] Crear alarmas
- [ ] Crear dashboards

### WAF

- [ ] Crear WAF para web pública
- [ ] Crear WAF para backoffice
- [ ] Crear reglas básicas
- [ ] Configurar rate limit

## Entregables

- Infraestructura dev
- Infraestructura staging
- Infraestructura production
- Documentación de despliegue

---

# 15. FASE 12 — CI/CD

## Objetivo

Automatizar build, test y deploy.

## GitHub Actions

### App mobile

- [ ] Lint
- [ ] Typecheck
- [ ] Tests
- [ ] Build Expo dev
- [ ] Build Expo preview
- [ ] Build Expo production

### Web pública

- [ ] Lint
- [ ] Typecheck
- [ ] Build
- [ ] Deploy staging
- [ ] Deploy production

### Backoffice

- [ ] Lint
- [ ] Typecheck
- [ ] Build
- [ ] Deploy staging
- [ ] Deploy production

### API

- [ ] Lint
- [ ] Typecheck
- [ ] Tests
- [ ] Docker build
- [ ] Push ECR
- [ ] Deploy ECS

### Workers

- [ ] Lint
- [ ] Typecheck
- [ ] Tests
- [ ] Docker build
- [ ] Push ECR
- [ ] Deploy ECS

### Infra

- [ ] Terraform fmt
- [ ] Terraform validate
- [ ] Terraform plan
- [ ] Terraform apply manual approval

## Entregables

- Pipelines funcionando
- Deploy automático a staging
- Deploy controlado a producción

---

# 16. FASE 13 — DESARROLLO FRONTEND MOBILE

## Objetivo

Crear la app visual navegable primero, usando mocks.

## Tareas base

- [ ] Crear proyecto Expo
- [ ] Configurar TypeScript
- [ ] Configurar navegación
- [ ] Configurar theme
- [ ] Configurar i18n
- [ ] Configurar mocks
- [ ] Configurar servicios fake
- [ ] Configurar store

## Usuario

- [ ] Auth
- [ ] Home
- [ ] Mapa
- [ ] Búsqueda
- [ ] Locales
- [ ] Eventos
- [ ] Beneficios
- [ ] Celebraciones
- [ ] Perfil

## Dueño

- [ ] Dashboard
- [ ] Local
- [ ] Eventos
- [ ] Beneficios
- [ ] Carta
- [ ] Equipo
- [ ] Analytics

## Embajador

- [ ] Perfil
- [ ] Dashboard
- [ ] Referidos
- [ ] QR incorporación

## Operación

- [ ] Escáner acceso
- [ ] Escáner beneficio
- [ ] Incidencias
- [ ] Supervisor

## Entregables

- App navegable
- Mocks completos
- Flujos principales visibles

---

# 17. FASE 14 — DESARROLLO WEB PÚBLICA

## Objetivo

Crear capa pública para compartir y publicitar.

## Tareas

- [ ] Crear proyecto Next.js
- [ ] Configurar TypeScript
- [ ] Configurar Tailwind
- [ ] Configurar i18n
- [ ] Configurar SEO
- [ ] Configurar Open Graph
- [ ] Crear home pública
- [ ] Crear landing local
- [ ] Crear landing evento
- [ ] Crear landing celebración
- [ ] Crear deep links
- [ ] Crear fallback descarga app

## Entregables

- vivenite.com MVP
- URLs compartibles
- SEO básico

---

# 18. FASE 15 — DESARROLLO BACKOFFICE

## Objetivo

Crear plataforma interna Vivenite.

## Tareas

- [ ] Crear proyecto Next.js
- [ ] Configurar TypeScript
- [ ] Configurar Tailwind
- [ ] Configurar Shadcn UI
- [ ] Configurar auth
- [ ] Configurar RBAC
- [ ] Crear layout
- [ ] Crear login interno
- [ ] Crear dashboard
- [ ] Crear módulo locales
- [ ] Crear módulo embajadores
- [ ] Crear módulo celebraciones
- [ ] Crear módulo eventos
- [ ] Crear módulo beneficios
- [ ] Crear módulo soporte
- [ ] Crear módulo analytics
- [ ] Crear módulo moderación
- [ ] Crear módulo auditoría
- [ ] Crear módulo usuarios internos
- [ ] Crear módulo roles
- [ ] Crear módulo configuración

## Entregables

- Backoffice navegable
- Vistas administrativas listas

---

# 19. FASE 16 — DESARROLLO BACKEND

## Objetivo

Crear API principal.

## Tareas base

- [ ] Crear proyecto NestJS
- [ ] Configurar TypeScript
- [ ] Configurar Prisma
- [ ] Configurar PostgreSQL
- [ ] Configurar Redis
- [ ] Configurar SQS
- [ ] Configurar Swagger
- [ ] Configurar JWT
- [ ] Configurar guards
- [ ] Configurar roles
- [ ] Configurar permisos
- [ ] Configurar validaciones
- [ ] Configurar logs

## Módulos

- [ ] Auth
- [ ] Users
- [ ] Venues
- [ ] Events
- [ ] Benefits
- [ ] Celebrations
- [ ] Ambassadors
- [ ] Operations
- [ ] Notifications
- [ ] Moderation
- [ ] Audit
- [ ] Analytics
- [ ] Backoffice

## Entregables

- API funcional
- Swagger disponible
- Integración con DB

---

# 20. FASE 17 — DESARROLLO WORKERS

## Objetivo

Procesar tareas asíncronas.

## Tareas

- [ ] Crear proyecto workers
- [ ] Configurar NestJS
- [ ] Configurar SQS consumers
- [ ] Configurar Firebase Admin
- [ ] Configurar SES
- [ ] Configurar S3
- [ ] Crear worker notificaciones
- [ ] Crear worker emails
- [ ] Crear worker QR
- [ ] Crear worker analytics
- [ ] Crear worker auditoría
- [ ] Crear worker métricas embajador
- [ ] Configurar DLQ handling
- [ ] Configurar reintentos

## Entregables

- Workers operativos
- Colas procesando
- DLQ monitoreadas

---

# 21. FASE 18 — INTEGRACIÓN FRONTEND / BACKEND

## Objetivo

Reemplazar mocks por API real.

## Tareas

- [ ] Configurar API client app
- [ ] Configurar API client web
- [ ] Configurar API client backoffice
- [ ] Integrar auth
- [ ] Integrar usuarios
- [ ] Integrar locales
- [ ] Integrar eventos
- [ ] Integrar beneficios
- [ ] Integrar celebraciones
- [ ] Integrar operación
- [ ] Integrar embajadores
- [ ] Integrar backoffice

## Entregables

- App conectada
- Web conectada
- Backoffice conectado

---

# 22. FASE 19 — QA Y TESTING

## Objetivo

Validar calidad antes de producción.

## Tareas

### Funcional

- [ ] Login
- [ ] Registro
- [ ] Home
- [ ] Mapa
- [ ] Eventos
- [ ] Beneficios
- [ ] Celebraciones
- [ ] QR
- [ ] Operación
- [ ] Backoffice

### Técnico

- [ ] Tests unitarios
- [ ] Tests integración
- [ ] Tests E2E
- [ ] Tests carga
- [ ] Tests seguridad
- [ ] Tests permisos

### Mobile

- [ ] iOS simulador
- [ ] iOS dispositivo real
- [ ] Android emulador
- [ ] Android dispositivo real

## Entregables

- Informe QA
- Bugs priorizados
- Release candidate

---

# 23. FASE 20 — SEGURIDAD

## Objetivo

Asegurar la plataforma.

## Tareas

- [ ] Revisar roles
- [ ] Revisar permisos
- [ ] Revisar endpoints públicos
- [ ] Revisar CORS
- [ ] Revisar rate limit
- [ ] Revisar secrets
- [ ] Revisar políticas S3
- [ ] Revisar WAF
- [ ] Revisar logs sensibles
- [ ] Revisar protección QR
- [ ] Revisar doble uso de beneficios
- [ ] Revisar doble check-in

## Entregables

- Checklist seguridad
- Correcciones aplicadas

---

# 24. FASE 21 — PUBLICACIÓN

## Objetivo

Publicar MVP.

## Web

- [ ] Publicar vivenite.com
- [ ] Publicar backoffice.vivenite.com
- [ ] Publicar api.vivenite.com

## Mobile

- [ ] Crear app en App Store Connect
- [ ] Crear app en Google Play Console
- [ ] Configurar metadata
- [ ] Configurar screenshots
- [ ] Configurar políticas
- [ ] Enviar revisión iOS
- [ ] Enviar revisión Android

## Producción

- [ ] Migraciones DB producción
- [ ] Seeds iniciales
- [ ] Configuración secrets producción
- [ ] Activar monitoreo
- [ ] Activar alarmas
- [ ] Validar backups

## Entregables

- MVP publicado
- Monitoreo activo
- Checklist go-live completo

---

# 25. FASE 22 — OPERACIÓN POST GO-LIVE

## Objetivo

Operar y mejorar la plataforma.

## Tareas

- [ ] Monitorear logs
- [ ] Monitorear errores
- [ ] Monitorear costos AWS
- [ ] Monitorear performance
- [ ] Revisar feedback usuarios
- [ ] Revisar feedback locales
- [ ] Priorizar bugs
- [ ] Priorizar mejoras
- [ ] Planificar V1

## Entregables

- Informe primera semana
- Backlog V1
- Métricas reales

---

# 26. RESUMEN DE FASES

```text
FASE 0  Organización inicial
FASE 1  Entorno local
FASE 2  Cuentas y accesos
FASE 3  Dominios y certificados
FASE 4  Repositorios
FASE 5  Definición funcional
FASE 6  UX/UI
FASE 7  Definición técnica
FASE 8  System Design
FASE 9  Modelo de datos
FASE 10 API Contract
FASE 11 Infraestructura como código
FASE 12 CI/CD
FASE 13 Frontend Mobile
FASE 14 Web Pública
FASE 15 Backoffice
FASE 16 Backend
FASE 17 Workers
FASE 18 Integración
FASE 19 QA
FASE 20 Seguridad
FASE 21 Publicación
FASE 22 Operación post go-live
```

---

# 27. ORDEN RECOMENDADO DE EJECUCIÓN REAL

Aunque el roadmap está ordenado por fases, algunas tareas pueden avanzar en paralelo.

## Bloque A — Base del proyecto

- Fase 0
- Fase 1
- Fase 2
- Fase 3
- Fase 4

## Bloque B — Definición

- Fase 5
- Fase 6
- Fase 7
- Fase 8
- Fase 9
- Fase 10

## Bloque C — Construcción visual

- Fase 13
- Fase 14
- Fase 15

## Bloque D — Construcción técnica

- Fase 11
- Fase 12
- Fase 16
- Fase 17

## Bloque E — Integración y salida

- Fase 18
- Fase 19
- Fase 20
- Fase 21
- Fase 22

---

# 28. CRITERIO DE AVANCE

No se debe considerar una fase como completa si no existen sus entregables documentados.

Cada fase debe dejar evidencia en:

- GitHub
- Documentación Markdown
- Checklist cerrado
- Pull Requests
- Ambientes desplegados cuando corresponda

---

# FIN DEL DOCUMENTO
