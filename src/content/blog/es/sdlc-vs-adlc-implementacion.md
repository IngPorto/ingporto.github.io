---
title: "SDLC y ADLC: diferencias y cómo implementar"
date: "2026-11-30"
category: "ADLC & PROCESOS"
summary: "Qué cambia al pasar de un ciclo de desarrollo tradicional (SDLC) a un Agentic Development Lifecycle (ADLC) sin sacrificar trazabilidad ni seguridad."
tags:
  - ADLC
  - SDLC
  - Agentic Loops
---

El **SDLC** (*Software Development Lifecycle*) asume que un humano redacta especificaciones, escribe código, ejecuta pruebas y abre un Pull Request. Cuando introducimos agentes autónomos o semi-autónomos en el repositorio, el cuello de botella se desplaza: ya no está en la escritura inicial, sino en la **revisión, el contexto y los controles de salida**. Ahí aparece el **ADLC** (*Agentic Development Lifecycle*).

## Diferencias concretas entre SDLC y ADLC

| Dimensión | SDLC tradicional | ADLC (Agentic Development Lifecycle) |
| :--- | :--- | :--- |
| **Unidad de trabajo** | Ticket interpretado y codificado manualmente por el desarrollador. | Especificación formal + contexto indexado (AST / Graph RAG) ejecutado en *loop*. |
| **Validación** | Pruebas unitarias y code review al final de la tarea. | Verificación automática en cada iteración del agente (*compile -> test -> harden*). |
| **Superficie de riesgo** | Errores humanos puntuales. | Desviación de arquitectura, dependencias inventadas o permisos excesivos a escala. |
| **Trazabilidad** | Commits y descripción del PR. | Registro completo: objetivo -> contexto consultado -> iteraciones -> evidencia de gates. |

## Cómo implementarlo sin romper el equipo

No hace falta rehacer toda la organización de ingeniería. Basta con introducir cuatro piezas concretas sobre el repositorio existente:

### 1. Contexto legible por máquina
Documenta invariantes de arquitectura cerca del código (`AGENTS.md`, esquemas OpenAPI, tipos estrictos en TypeScript o contratos Protobuf). Si una regla solo vive en la cabeza de alguien o en un chat, el agente la va a violar.

### 2. Loop de ejecución acotado
Un agente nunca debería editar 40 archivos en un solo paso sin retroalimentación. El ciclo debe ejecutarse sobre un entorno aislado con comandos deterministas:

```bash
# Bucle mínimo de verificación local antes de proponer PR
npm run typecheck && npm test -- --runInBand && npm run check:security
```

### 3. Hardening automático antes de revisión humana
Si un humano tiene que revisar errores de formato, tipos rotos o fugas de secretos en código generado, el ADLC está mal configurado. Esos filtros van en CI (GitHub Actions) y como precondición del loop.

### 4. Compuerta humana en decisiones irreversibles
El agente puede proponer migraciones, endpoints y pruebas. La aprobación de cambios sobre autenticación, permisos IAM, esquemas de base de datos y exposición de red sigue siendo responsabilidad explícita del ingeniero.
