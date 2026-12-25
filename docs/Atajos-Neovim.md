# Atajos de teclado para desarrollo web en Neovim (LazyVim)

Esta guía recopila los atajos de teclado más útiles para el desarrollo web full-stack (TypeScript, React, Next.js, HTML, CSS, Tailwind) en Neovim con LazyVim.

> **Nota**: `<leader>` es la tecla espacio por defecto en LazyVim. `<localleader>` es `\` (barra invertida).

---

## 1. Navegación LSP (TypeScript, HTML, CSS, Tailwind)

| Atajo | Acción | Modo |
|---|---|---|
| `gd` | Ir a definición | Normal |
| `gD` | Ir a declaración | Normal |
| `gr` | Ir a referencias | Normal |
| `gI` | Ir a implementación | Normal |
| `gy` | Ir a definición de tipo | Normal |
| `K` | Hover (documentación) | Normal |
| `gK` | Ayuda de firma (signature help) | Normal |
| `<c-k>` | Ayuda de firma | Insertar |
| `]]` | Siguiente referencia | Normal |
| `[[` | Referencia anterior | Normal |
| `<a-n>` | Siguiente referencia | Normal |
| `<a-p>` | Referencia anterior | Normal |
| `<leader>ss` | Símbolos del documento (LSP) | Normal |
| `<leader>sS` | Símbolos del workspace (LSP) | Normal |
| `gai` | Llamadas entrantes (call hierarchy) | Normal |
| `gao` | Llamadas salientes (call hierarchy) | Normal |

---

## 2. Acciones de código y refactorización

| Atajo | Acción | Modo |
|---|---|---|
| `<leader>ca` | Code actions (fix imports, refactors) | Normal / Visual |
| `<leader>cA` | Source actions | Normal |
| `<leader>cr` | Renombrar símbolo | Normal |
| `<leader>cR` | Renombrar archivo | Normal |
| `<leader>co` | Organizar imports | Normal |
| `<leader>cc` | Ejecutar codelens | Normal / Visual |
| `<leader>cC` | Refrescar y mostrar codelens | Normal |

---

## 3. Formateo y linting

| Atajo | Acción | Modo |
|---|---|---|
| `<leader>cf` | Formatear (Prettier) | Normal / Visual |
| `<leader>cd` | Ver diagnósticos (ESLint) | Normal |
| `[d` | Diagnóstico anterior | Normal |
| `]d` | Siguiente diagnóstico | Normal |
| `<leader>cd` | Mostrar diagnósticos en ventana flotante | Normal |

---

## 4. Diagnósticos y errores

| Atajo | Acción | Modo |
|---|---|---|
| `<leader>cd` | Mostrar diagnósticos | Normal |
| `<leader>xx` | Diagnósticos en Trouble (si está instalado) | Normal |
| `[d` | Ir al diagnóstico anterior | Normal |
| `]d` | Ir al siguiente diagnóstico | Normal |

---

## 5. Archivos y búsqueda (Telescope)

| Atajo | Acción | Modo |
|---|---|---|
| `<leader><space>` | Buscar archivos | Normal |
| `<leader>ff` | Buscar archivos | Normal |
| `<leader>fg` | Buscar texto (grep) | Normal |
| `<leader>fb` | Buscar buffers abiertos | Normal |
| `<leader>fr` | Archivos recientes | Normal |
| `<leader>fc` | Buscar en la configuración | Normal |
| `<leader>fp` | Buscar proyectos | Normal |
| `<leader>/` | Buscar en el buffer actual | Normal |
| `<leader>sn` | Buscar en notificaciones | Normal |

---

## 6. Edición y navegación de código

| Atajo | Acción | Modo |
|---|---|---|
| `gcc` | Comentar/descomentar línea | Normal |
| `gc` | Comentar/descomentar selección | Visual |
| `gco` | Añadir comentario al final de la línea | Normal |
| `gcO` | Añadir comentario al inicio de la línea | Normal |
| `gcap` | Comentar párrafo | Normal |
| `sa` | Añadir texto alrededor (mini.surround) | Normal |
| `sd` | Eliminar texto alrededor | Normal |
| `sr` | Reemplazar texto alrededor | Normal |
| `%` | Ir al par correspondiente | Normal |
| `*` | Buscar palabra bajo el cursor | Normal |
| `#` | Buscar palabra bajo el cursor hacia atrás | Normal |

---

## 7. Movimiento y navegación

| Atajo | Acción | Modo |
|---|---|---|
| `gg` | Ir al inicio del archivo | Normal |
| `G` | Ir al final del archivo | Normal |
| `{` | Párrafo anterior | Normal |
| `}` | Siguiente párrafo | Normal |
| `%` | Ir al par correspondiente | Normal |
| `H` | Inicio de la línea visible | Normal |
| `M` | Centro de la línea visible | Normal |
| `L` | Final de la línea visible | Normal |
| `zz` | Centrar cursor en la pantalla | Normal |
| `zt` | Cursor en la parte superior | Normal |
| `zb` | Cursor en la parte inferior | Normal |

---

## 8. Ventanas y splits

| Atajo | Acción | Modo |
|---|---|---|
| `<c-w>s` | Split horizontal | Normal |
| `<c-w>v` | Split vertical | Normal |
| `<c-w>h` | Ir al split izquierdo | Normal |
| `<c-w>j` | Ir al split inferior | Normal |
| `<c-w>k` | Ir al split superior | Normal |
| `<c-w>l` | Ir al split derecho | Normal |
| `<c-w>q` | Cerrar split | Normal |
| `<c-w>o` | Cerrar todos los splits excepto el actual | Normal |
| `<c-w>=` | Igualar tamaños de splits | Normal |

---

## 9. Terminal integrada

| Atajo | Acción | Modo |
|---|---|---|
| `<leader>ft` | Abrir terminal flotante | Normal |
| `<leader>fT` | Abrir terminal en split | Normal |
| `<c-/>` | Alternar terminal | Normal |
| `<c-_>` | Alternar terminal | Normal |
| `:terminal` | Abrir terminal en buffer | Comando |

---

## 10. Git (LazyVim)

| Atajo | Acción | Modo |
|---|---|---|
| `<leader>gg` | Abrir LazyGit | Normal |
| `<leader>gf` | Ver archivo en Git | Normal |
| `<leader>gl` | Ver log de Git | Normal |
| `<leader>gs` | Ver estado de Git | Normal |
| `<leader>gb` | Ver blame | Normal |
| `<leader>gd` | Ver diff | Normal |
| `]c` | Siguiente cambio (hunk) | Normal |
| `[c` | Cambio anterior (hunk) | Normal |
| `<leader>ghs` | Stage hunk | Normal |
| `<leader>ghr` | Reset hunk | Normal |
| `<leader>ghp` | Preview hunk | Normal |

---

## 11. Atajos específicos de Quarto / Markdown

| Atajo | Acción | Modo |
|---|---|---|
| `<localleader>rc` | Ejecutar celda actual | Normal |
| `<localleader>ra` | Ejecutar celdas superiores | Normal |
| `<localleader>rA` | Ejecutar todas las celdas | Normal |
| `<localleader>rl` | Ejecutar línea actual | Normal |
| `<localleader>qp` | Vista previa de Quarto | Normal |
| `<localleader>mi` | Inicializar kernel (Molten) | Normal |
| `<localleader>rr` | Reevaluar celda | Normal |
| `<localleader>rd` | Eliminar salida de celda | Normal |
| `<localleader>oh` | Ocultar salida | Normal |
| `[c` | Bloque de código anterior | Normal |
| `]c` | Siguiente bloque de código | Normal |

---

## 12. Atajos de RStudio (modo inserción)

| Atajo | Acción | Modo |
|---|---|---|
| `<a-->` | Insertar `<-` | Insertar |
| `<a-+>` | Insertar `|>` | Insertar |

---

## 13. Atajos de buffer

| Atajo | Acción | Modo |
|---|---|---|
| `<leader>,` | Buscar buffers | Normal |
| `<leader>bb` | Cambiar al otro buffer | Normal |
| `<leader>bd` | Cerrar buffer | Normal |
| `<leader>bD` | Cerrar buffer y ventana | Normal |
| `<leader>bo` | Cerrar otros buffers | Normal |
| `<leader>bp` | Fijar buffer | Normal |
| `<leader>br` | Cerrar buffers a la derecha | Normal |
| `<leader>bl` | Cerrar buffers a la izquierda | Normal |
| `<S-h>` | Buffer anterior | Normal |
| `<S-l>` | Siguiente buffer | Normal |

---

## 14. Atajos de LazyVim (gestión de plugins)

| Atajo | Acción | Modo |
|---|---|---|
| `<leader>l` | Abrir Lazy | Normal |
| `<leader>L` | Abrir LazyExtras | Normal |
| `:Lazy` | Abrir Lazy | Comando |
| `:LazyExtras` | Abrir LazyExtras | Comando |
| `:Mason` | Abrir Mason | Comando |
| `:Lazy sync` | Sincronizar plugins | Comando |
| `:Lazy update` | Actualizar plugins | Comando |
| `:Lazy clean` | Limpiar plugins no usados | Comando |

---

## 15. Atajos de búsqueda y reemplazo

| Atajo | Acción | Modo |
|---|---|---|
| `/` | Buscar hacia adelante | Normal |
| `?` | Buscar hacia atrás | Normal |
| `n` | Siguiente coincidencia | Normal |
| `N` | Coincidencia anterior | Normal |
| `:%s/viejo/nuevo/g` | Reemplazar en todo el archivo | Comando |
| `:s/viejo/nuevo/g` | Reemplazar en la línea actual | Comando |
| `:s/viejo/nuevo/gc` | Reemplazar con confirmación | Comando |

---

## 16. Atajos de edición rápida

| Atajo | Acción | Modo |
|---|---|---|
| `ciw` | Cambiar palabra interior | Normal |
| `ci"` | Cambiar contenido entre comillas | Normal |
| `ci'` | Cambiar contenido entre comillas simples | Normal |
| `ci(` | Cambiar contenido entre paréntesis | Normal |
| `ci{` | Cambiar contenido entre llaves | Normal |
| `ci[` | Cambiar contenido entre corchetes | Normal |
| `cit` | Cambiar contenido de etiqueta HTML | Normal |
| `diw` | Eliminar palabra interior | Normal |
| `di"` | Eliminar contenido entre comillas | Normal |
| `dit` | Eliminar contenido de etiqueta HTML | Normal |
| `yiw` | Copiar palabra interior | Normal |
| `viw` | Seleccionar palabra interior | Normal |
| `vit` | Seleccionar contenido de etiqueta HTML | Normal |

---

## 17. Atajos de plegado (folding)

| Atajo | Acción | Modo |
|---|---|---|
| `za` | Alternar plegado | Normal |
| `zo` | Abrir plegado | Normal |
| `zc` | Cerrar plegado | Normal |
| `zR` | Abrir todos los plegados | Normal |
| `zM` | Cerrar todos los plegados | Normal |
| `zj` | Ir al siguiente plegado | Normal |
| `zk` | Ir al plegado anterior | Normal |

---

## 18. Atajos de Noice (mensajes y notificaciones)

| Atajo | Acción | Modo |
|---|---|---|
| `:Noice` | Ver historial de mensajes | Comando |
| `:Noice errors` | Ver solo errores | Comando |
| `:Noice last` | Ver último mensaje | Comando |
| `:Noice dismiss` | Descartar notificaciones | Comando |
| `<leader>sn` | Buscar en notificaciones | Normal |

---

## 19. Atajos de Trouble (diagnósticos)

| Atajo | Acción | Modo |
|---|---|---|
| `<leader>xx` | Abrir Trouble | Normal |
| `<leader>xX` | Trouble: solo buffer actual | Normal |
| `<leader>cs` | Trouble: símbolos | Normal |
| `<leader>cl` | Trouble: LSP | Normal |
| `<leader>xL` | Trouble: location list | Normal |
| `<leader>xQ` | Trouble: quickfix list | Normal |

---

## 20. Atajos de pruebas (neotest, si está instalado)

| Atajo | Acción | Modo |
|---|---|---|
| `<leader>tt` | Ejecutar test más cercano | Normal |
| `<leader>tT` | Ejecutar todos los tests | Normal |
| `<leader>tr` | Ejecutar test en archivo | Normal |
| `<leader>td` | Debug test más cercano | Normal |
| `<leader>to` | Mostrar salida del test | Normal |
| `<leader>tS` | Detener test | Normal |

---

## Resumen rápido de los más usados

| Atajo | Acción |
|---|---|
| `gd` | Ir a definición |
| `gr` | Ir a referencias |
| `K` | Documentación hover |
| `<leader>ca` | Code actions |
| `<leader>cr` | Renombrar |
| `<leader>cf` | Formatear |
| `<leader>cd` | Diagnósticos |
| `<leader><space>` | Buscar archivos |
| `<leader>fg` | Buscar texto |
| `<leader>gg` | LazyGit |
| `<leader>ft` | Terminal flotante |
| `<c-w>v` | Split vertical |
| `<c-w>s` | Split horizontal |

---

## Referencias

- Documentación de LazyVim: https://www.lazyvim.org/
- Documentación de nvim-lspconfig: https://github.com/neovim/nvim-lspconfig
- Documentación de Telescope: https://github.com/nvim-telescope/telescope.nvim
- Documentación de Noice: https://github.com/folke/noice.nvim
- Documentación de Trouble: https://github.com/folke/trouble.nvim