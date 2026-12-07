# Wonder Villavicencio

Sitio de [wondervillavicencio.com](https://wondervillavicencio.com) y de [link.wondervillavicencio.com](https://link.wondervillavicencio.com), desplegados en Netlify desde `main`.

## Estructura

| Ruta | Qué es |
|---|---|
| `public/index.html` | Página principal. HTML, CSS y JS en un solo archivo, sin framework. |
| `public/assets/` | Imágenes (AVIF y WebP), fuentes y Lenis (scroll suave) de la página principal. |
| `public/images/` | Favicons, manifest y logo. |
| `public/propuesta/` | Vacía a propósito. Reservada para futuras propuestas: no aparece en buscadores (`robots.txt` y cabecera `X-Robots-Tag`). |
| `src/link/` | Página de enlaces de `link.wondervillavicencio.com`. |
| `src/` (resto) | Proyecto Nuxt del sitio anterior. Ya no forma parte del build; queda solo como referencia. |

## Ver en local

```bash
python -m http.server 1000 --directory public
```

Luego abrir http://localhost:1000.

## Despliegue

Netlify ejecuta el comando de `netlify.toml`, que copia `public/` y `src/link/` a `dist/`. No hay paso de compilación.

## Ajustes rápidos en `public/index.html`

- **Reservas:** al inicio del script, `RESERVA.modo` vale `'whatsapp'` (reservas por WhatsApp con el aviso de diciembre) u `'online'` (todos los botones abren sari-plus).
- **Horarios:** el objeto `HOURS` del script calcula el estado "Abierta / Cerrada"; el texto visible está en la sección `#sedes`.
- **Reseñas:** son tarjetas `<article class="rc">` dentro de `#rvTrack`. La calificación (4,8 · 123 opiniones) aparece en el hero y en `#opiniones`.
