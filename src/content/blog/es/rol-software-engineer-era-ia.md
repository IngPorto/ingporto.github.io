---
title: "Qué hace un ingeniero de software cuando la IA escribe el código"
date: "2026-11-28"
category: "INGENIERÍA & ARQUITECTURA"
summary: "Escribir sintaxis dejó de ser el cuello de botella. El valor del ingeniero pasa a la especificación de límites, la verificación de sistemas y la responsabilidad en producción."
tags:
  - AI Engineering
  - Platform Security
  - Arquitectura
---

Durante años medimos buena parte del trabajo diario por la velocidad para escribir código de aplicación. Cuando un modelo como Claude o Codex puede producir un controlador completo o una migración en segundos, esa métrica pierde sentido. Lo que sigue siendo escaso —y costoso si falla— es el criterio para decidir **qué construir, qué no exponer y cómo demostrar que funciona bajo carga real**.

## 1. De escribir líneas a diseñar restricciones

Un agente puede generar un endpoint OAuth o una regla de Nginx con sintaxis válida, pero no conoce las implicaciones de negocio si un token queda sobre-privilegiado o si un servicio interno termina expuesto en la capa de tráfico.

En sistemas distribuidos (por ejemplo, servicios separados entre AWS y GCP con ruteo en Istio y Envoy), el trabajo del ingeniero senior se concentra en definir invariantes antes de aceptar una línea generada:

- **Límites de confianza:** dónde termina el tráfico público, qué valida el gateway y qué credenciales nunca salen del backend.
- **Presupuestos de latencia y SLA:** qué rutas son críticas para autenticación y cuáles pueden degradarse sin tumbar el resto de la plataforma.
- **Contratos observables:** logs estructurados, métricas y alertas que permitan diagnosticar un incidente a las 3:00 a.m.

## 2. Contexto estructurado sobre prompts largos

Pedirle a un modelo que "arregle un bug" con un fragmento suelto produce código plausible pero frágil. En cambio, cuando el flujo conecta un **Graph RAG** sobre dependencias reales del repositorio, reglas de arquitectura y pruebas automatizadas, la IA deja de adivinar nombres de módulos o contratos internos.

```ts
// El ingeniero define el contrato; el agente opera dentro del borde.
export interface AuthRoutePolicy {
  serviceId: string;
  criticality: "tier-1" | "tier-2" | "tier-3";
  exposure: "internal-only" | "edge-authenticated";
  maxTokenTtlSeconds: number;
}
```

## 3. El código es inventario; el sistema en producción es el activo

Cada línea que entra al repositorio cuesta mantenimiento, auditorías de seguridad y tiempo de lectura del equipo. Aceptar código generado sin entenderlo multiplica la deuda técnica más rápido que antes.

El rol del Software Engineer hoy se parece menos al de un redactor de sintaxis y más al de un **auditor de sistemas**: diseña la arquitectura, construye las compuertas de verificación (tests, análisis estático, políticas de tráfico) y asume la responsabilidad final cuando el código llega a producción.
