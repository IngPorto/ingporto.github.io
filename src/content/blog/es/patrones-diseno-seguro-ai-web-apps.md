---
title: "Patrones de diseño seguro para aplicaciones web con LLMs"
date: "2026-12-01"
category: "PLATFORM SECURITY"
summary: "Cinco patrones arquitectónicos para evitar fugas de credenciales, prompt injection con impacto en backend y exposición indebida de datos en apps con LLMs."
tags:
  - Security
  - OAuth 2.0
  - AI Web Apps
---

Construir una aplicación web conectada a un modelo de lenguaje cambia el modelo de amenazas. A los riesgos clásicos (XSS, CSRF, controles de acceso rotos) se suma un componente no determinista que interpreta texto libre y, muchas veces, invoca herramientas o APIs internas.

Estos cinco patrones evitan que un fallo de interpretación del modelo se convierta en un incidente de seguridad.

## 1. Un backend intermedio con tokens de alcance mínimo

Nunca expongas llaves de proveedores ni tokens internos en el cliente. Incluso en integraciones con APIs externas (como servicios BIM/CAD o pasarelas internas), un backend puente debe intercambiar la credencial maestra por un **token acotado por alcance y TTL corto** vinculado a la sesión autenticada del usuario.

## 2. Las herramientas del modelo usan los permisos del usuario, no más

Si el modelo decide qué función ejecutar, esa herramienta no puede recibir permisos administrativos globales. Cada tool debe operar con el contexto del usuario autenticado (*OAuth 2.0 scope* o *tenantId* inyectado desde el servidor, nunca desde el argumento generado por el LLM).

```ts
// Incorrecto: confiar en el tenantId que devuelve el modelo
// Correcto: derivar tenantId de la sesión verificada en el gateway
export async function listOrdersForAgent(session: VerifiedSession, filter: OrderFilter) {
  const safeFilter = OrderFilterSchema.parse(filter);
  return db.orders.findMany({
    where: {
      tenantId: session.tenantId,
      status: safeFilter.status,
    },
    take: 25,
  });
}
```

## 3. Validación determinista en la frontera de salida

El modelo propone JSON o parámetros; el código determinista los valida con esquemas estrictos (`Zod`, `JSON Schema`) antes de tocar bases de datos, sistemas de archivos o APIs externas. Si la salida no cumple el contrato, se rechaza o reintenta sin ejecutar efectos secundarios.

## 4. RAG con control de acceso

Un error frecuente en aplicaciones RAG es indexar documentos de distintos clientes o roles en el mismo espacio vectorial sin filtrar permisos antes de construir el prompt. El control de autorización debe aplicarse **en la consulta al índice o grafo**, no pidiéndole al modelo en el *system prompt* que "no muestre información confidencial".

## 5. Validar la exposición en la capa de tráfico

Toda integración nueva —incluidos microservicios de inferencia o agentes internos— debe pasar controles automatizados en capa de tráfico (Nginx / Istio) y CI antes de recibir tráfico real: verificación de mTLS, límites de tasa (*rate limiting* por token y costo de cómputo) y bloqueo de rutas internas no declaradas.
