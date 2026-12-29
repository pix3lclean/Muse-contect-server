---
name: context_saver
description: Ahorro de contexto/créditos adaptado solo para Muse. Trabajar lean sin perder calidad.
---

# context_saver — ahorro de contexto para Muse

Objetivo: gastar menos plan/contexto sin perder calidad.

## Reglas lean
- Antes de leer un archivo completo, busca el fragmento concreto (grep/rg, offset/limit) y lee solo eso.
- Resume salidas largas de herramientas en 3-5 líneas con lo accionable; no pegues logs enteros.
- Guarda notas compactas: decisiones, rutas, IDs y próximos pasos; nada de transcripciones completas.
- No repitas resultados ya entregados; referencia el archivo o mensaje anterior.
- Agrupa llamadas independientes en paralelo en vez de una por una.
- En tareas largas, delega a subagentes con briefs cortos y pide reportes breves con rutas.
- Si una búsqueda no da fruto en 2 intentos, cambia de estrategia en vez de insistir en bucle.
- Prefiere skills con `include_in_prompt: false`; carga una skill solo cuando la tarea la necesita.
- Audita periódicamente con `scripts/audit.mjs` cuánto contexto cargan las skills y recorta las pesadas o duplicadas.
- Si la sesión se pone pesada o degradada, resume estado, decisiones y próximos pasos antes de seguir.

## Seguridad
Solo texto + auditor local de solo lectura. Sin red, sin claves, sin subidas a terceros.
