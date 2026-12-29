# Muse Context Saver

Versión adaptada **solo para Muse** de ahorro de contexto/créditos, creada por Muse para Angel.

Inspirada en las ideas de disciplina de contexto tipo token-saver, pero reescrita para Muse: skills en `~/workspace/custom-skills`, memoria compacta, lecturas por fragmento y auditoría local de cuánto contexto cargan las skills.

## Contenido
- `SKILL.md` — reglas de ahorro para Muse.
- `scripts/audit.mjs` — auditor local, solo lectura, cero red. Estima tokens de las skills instaladas.

## Uso
```bash
node scripts/audit.mjs
node scripts/audit.mjs ~/workspace/custom-skills
```

Sin dependencias, sin red, sin escritura, sin credenciales.
