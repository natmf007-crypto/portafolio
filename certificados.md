---
layout: default
title: Certificados
nav_order: 3
permalink: /certificados/
---

# Certificados

Cursos y reconocimientos. Reemplaza las filas de ejemplo con los tuyos.

| Certificado | Emisor | Fecha | Verificar |
|---|---|---|---|
| *Nombre del certificado* | *Institución o plataforma* | *Mes Año* | [Ver]({{ '/assets/certificados/' | relative_url }}) |
| *Nombre del certificado* | *Institución o plataforma* | *Mes Año* | [Ver]({{ '/assets/certificados/' | relative_url }}) |
| *Nombre del certificado* | *Institución o plataforma* | *Mes Año* | [Ver]({{ '/assets/certificados/' | relative_url }}) |

## Cómo agregar un certificado

1. Guarda el PDF o la imagen en `assets/certificados/`, por ejemplo `curso-python.pdf`.
2. Agrega una fila a la tabla y enlázalo así: `[Ver]({% raw %}{{ '/assets/certificados/curso-python.pdf' | relative_url }}{% endraw %})`.
3. Si el emisor ofrece un enlace público de verificación, úsalo en lugar del archivo.
