# CubicApp · Fase 2 · Modelo de datos

> Propuesta para revisar antes de escribir migraciones.
> Parte de lo que ya existe en el repo: `users`, `teams` (organización), `team_members` (rol Owner/Admin/Member), `team_invitations`, `users.is_super_admin`, `users.locale`, y el `TeamScope` / `BelongsToTeam`.
> Convención: tablas y columnas en inglés, como el código actual. El glosario de la sección 1 traduce cada una al lenguaje del cliente.
> Lo marcado **(por confirmar)** depende de preguntas abiertas al cliente (sección 12).

---

## 1. Glosario: tabla ↔ concepto del negocio

| Tabla | Concepto en CubicApp |
|---|---|
| `teams` | Organización / entidad (empresa contratista, supervisora, institución contratante) |
| `groups` | Grupo (departamento dentro de una organización) |
| `projects` | Proyecto / plantilla de cubicación |
| `project_parties` | Entidad que participa en el proyecto con un papel (contratista, supervisión, contratante) |
| `project_members` | Usuario con acceso al proyecto, representando a una entidad, con permisos |
| `sections` | Sección del presupuesto (Base, NP, Aumento de precio, Equilibrio económico, personalizada) |
| `budget_items` | Concepto: capítulo o partida |
| `units` | Unidad de medida (m, m², m³, ud, m³·km…) |
| `quantity_changes` | Aumento o reducción de cantidad (AC / RC) de una partida |
| `addenda` | Adenda |
| `cubications` | Cubicación N |
| `support_columns` / `support_lines` | Hoja de soporte (metrado) de una partida: columnas y líneas |
| `cubication_item_balances` | Foto de cada partida en cada cubicación (anterior, actual, acumulado) |
| `cubication_approvals` | Aprobación de una entidad a una cubicación |
| `attachments` | Anexos (fotos, videos, documentos) |
| `credit_transactions` | Movimientos de créditos |

---

## 2. Decisiones de arquitectura

### 2.1 El proyecto NO es un modelo de un solo tenant
Hoy `BelongsToTeam` + `TeamScope` filtran todo por `current_team_id`. Eso sirve para lo que es **de una organización**: grupos, créditos, plantillas de documentos, etiquetas.

Un proyecto, en cambio, lo comparten **varias organizaciones** (contratista, supervisión, contratante), cada una con sus usuarios. Por eso:

- `projects.owner_team_id` indica quién lo creó y paga los créditos. Es **dueño**, no tenant.
- El acceso se resuelve con `project_members`, no con un scope global.
- Todo lo que cuelga del proyecto (presupuesto, cubicaciones, soportes…) lleva `project_id` y se protege con un **`ProjectPolicy` + middleware `EnsureProjectAccess`**. Rutas: `/{current_team}/proyectos/{project}/...`.
- La lista de proyectos de un usuario es: *proyectos donde existe `project_members` con su `user_id` y una `project_party` de su `current_team`*.

### 2.2 Casi nada se guarda como total
Las cantidades se **derivan**:

```
contractual(partida, N) = budget_items.original_quantity
                          + Σ quantity_changes.delta  (efectivos en cubicación ≤ N)

actual(partida, N)      = Σ support_lines.quantity    (cubication = N)
anterior(partida, N)    = Σ support_lines.quantity    (cubication < N)
acumulado(partida, N)   = anterior + actual

monto = cantidad × unit_price × factor_inflación (1 si no hay tabla)
```

Para que el panel y la grilla sean rápidos, el resultado se **materializa** en `cubication_item_balances`:
- Para las cubicaciones **abiertas**, se recalcula con un job cada vez que cambia algo (línea de soporte, cambio de cantidad, P.U.).
- Para las **certificadas**, la fila se congela y es la fuente de verdad (inmutable). Si después alguien corrige el origen, lo certificado no cambia.

### 2.3 Dinero y cantidades
- `decimal(20,4)` para cantidades, `decimal(20,4)` para P.U. y `decimal(20,2)` para montos. Nunca `float`.
- Moneda por proyecto (`projects.currency`, ISO 4217: `DOP`, `USD`). Una moneda por proyecto **(por confirmar)**.
- En PHP, usar `brick/math` (BigDecimal) para los cálculos.

### 2.4 Inmutabilidad y bloqueo
- Una cubicación certificada bloquea las `support_lines` y los `quantity_changes` que apuntan a ella o a una anterior. Se valida en la capa de dominio (servicios/acciones) y se refuerza con un *observer* que lanza una excepción.
- Bloqueo optimista: columna `lock_version` en `budget_items`, `support_lines` y `cubications`, para que dos usuarios no se pisen al editar.

### 2.5 Auditoría
Toda escritura sobre el presupuesto, los soportes y las cubicaciones pasa por `activity_log`, con `batch_uuid`. Sirve para:
- las notificaciones que llevan "directo a la modificación";
- el historial de quién cambió qué;
- base para el undo/redo del lado del servidor.

---

## 3. Diagrama de entidades (núcleo)

```mermaid
erDiagram
    teams ||--o{ groups : tiene
    teams ||--o{ project_parties : participa
    projects ||--o{ project_parties : "entidades"
    project_parties ||--o{ project_members : "usuarios"
    users ||--o{ project_members : accede
    groups |o--o{ project_parties : clasifica

    projects ||--o{ sections : tiene
    projects ||--o{ budget_items : tiene
    sections ||--o{ budget_items : agrupa
    budget_items ||--o{ budget_items : "padre/hijo"
    units |o--o{ budget_items : mide

    projects ||--o{ cubications : tiene
    projects ||--o{ addenda : tiene
    budget_items ||--o{ quantity_changes : modifica
    cubications ||--o{ quantity_changes : "rige desde"
    addenda |o--o{ quantity_changes : formaliza

    budget_items ||--o{ support_columns : define
    budget_items ||--o{ support_lines : mide
    cubications ||--o{ support_lines : "pertenece a"
    support_lines ||--o{ attachments : anexa

    cubications ||--o{ cubication_item_balances : "foto"
    budget_items ||--o{ cubication_item_balances : "foto"
    cubications ||--o{ cubication_approvals : recibe
    project_parties ||--o{ cubication_approvals : aprueba

    teams ||--o{ credit_transactions : mueve
    projects ||--o{ project_activations : activa
```

---

## 4. Organización, grupos y acceso

### `users` (existe) — agregar
| Columna | Tipo | Nota |
|---|---|---|
| `first_name`, `last_name` | string | El registro ya pide nombre y apellido; hoy se juntan en `name`. `name` puede quedar como columna calculada o accessor. |
| `avatar_path` | string null | |
| `theme` | string(16) null | claro / oscuro / gris |

### `teams` (existe) — agregar
| Columna | Tipo | Nota |
|---|---|---|
| `tax_id` | string null | RNC |
| `logo_path` | string null | Para encabezados de cubicación |
| `status` | string | `active`, `suspended` (lo usa el admin) |

### `groups`
| Columna | Tipo | Nota |
|---|---|---|
| `id` | bigint | |
| `team_id` | fk teams | `BelongsToTeam` |
| `name` | string | |
| `leader_user_id` | fk users | Gestiona accesos del grupo |
| timestamps, soft deletes | | |

### `group_members`
`group_id`, `user_id`, unique(`group_id`,`user_id`).

> Visibilidad: un miembro de grupo ve solo los proyectos cuya `project_party` de su organización tiene ese `group_id`. Los Owner/Admin del team ven todos los grupos (es la "jerarquía superior").

### `projects`
| Columna | Tipo | Nota |
|---|---|---|
| `id` | bigint | |
| `ulid` | ulid unique | Para URLs, sin exponer ids secuenciales |
| `owner_team_id` | fk teams | Organización dueña: paga créditos |
| `created_by` | fk users | "Dueño del proyecto" (usuario principal) |
| `name` | string | Nombre de la obra |
| `contract_number` | string null | "Contrato No. 8-2022" |
| `description` | text null | |
| `location` | string null | Texto libre ("Provincia Samaná") |
| `latitude`, `longitude` | decimal(10,7) null | Mapa |
| `currency` | char(3) | `DOP` por defecto |
| `status` | string | `pending`, `active`, `paused`, `archived` |
| `plan` | string | `basic`, `premium` |
| `contract_start_date`, `contract_end_date` | date null | Vigencia original |
| `activated_at`, `active_until` | timestamp null | Periodo pagado (bloques de 3 meses) |
| `paused_at`, `archived_at` | timestamp null | |
| `settings` | json | Defaults de cubicación (descripción/fecha), redondeo de "ud", orden de columnas, consolidaciones de vista |
| `lock_version` | int | |
| timestamps, soft deletes | | |

Índices: `owner_team_id`, `status`.

### `project_parties` — entidad participante
| Columna | Tipo | Nota |
|---|---|---|
| `id` | bigint | |
| `project_id` | fk | |
| `team_id` | fk teams | La organización |
| `role` | string | `contractor`, `supervisor`, `client` (contratante) |
| `group_id` | fk groups null | En qué grupo **de esa organización** se clasifica el proyecto |
| `display_name` | string null | Nombre como sale en el encabezado, si difiere |
| timestamps | | |

Unique(`project_id`, `team_id`). Una organización tiene un solo papel por proyecto **(por confirmar)**.

### `project_members` — usuario en el proyecto
| Columna | Tipo | Nota |
|---|---|---|
| `id` | bigint | |
| `project_id` | fk | |
| `project_party_id` | fk | Entidad que representa |
| `user_id` | fk users | |
| `preset` | string | `viewer`, `measurer`, `reviewer`, `approver`, `manager`, `owner` |
| `permissions` | json | Lista final de permisos (el preset la inicializa; se puede ajustar) |
| `invited_by` | fk users null | "Quién invitó a quién" |
| `joined_at` | timestamp | |
| `left_at` | timestamp null | Al desvincularse |
| timestamps | | |

Unique(`project_id`, `user_id`).

**Enum `ProjectPermission`** (en `app/Enums`, como `TeamPermission`):
`project:view`, `project:view-amounts`, `project:update-info`, `project:manage-members`, `project:pause`, `project:archive`,
`budget:edit-contract` (modo edición contractual), `budget:change-orders` (AC/RC/NP), `budget:addenda`,
`support:edit`, `support:attach`,
`cubication:create`, `cubication:submit`, `cubication:approve`, `cubication:certify`, `cubication:uncertify` (solo el dueño),
`dossier:manage`, `comments:write`.

Regla: nadie otorga un permiso que no tiene.

### `project_invitations`
`id`, `project_id`, `code` (unique), `email`, `project_party_id` null (si se invita a una entidad que ya participa), `party_role` null (si se invita a una entidad nueva: al aceptar, el usuario elige con cuál de sus organizaciones entra), `preset`, `permissions` json, `invited_by`, `expires_at`, `accepted_at`, timestamps.

### `label_definitions` y `project_labels` — etiquetas
- `label_definitions`: `id`, `team_id` (`BelongsToTeam`), `name` ("Provincia", "Tipo de proyecto"), `type` (`text`, `select`), `options` json null.
- `project_labels`: `project_id`, `label_definition_id`, `value`. Unique(`project_id`, `label_definition_id`).

Cada organización tiene su propia taxonomía y filtra con ella.

---

## 5. Presupuesto (estructura contractual)

### `units` — catálogo
| Columna | Tipo | Nota |
|---|---|---|
| `id` | bigint | |
| `team_id` | fk null | null = unidad del sistema; con valor = unidad personalizada de la organización |
| `symbol` | string | `m3` |
| `nature` | string | `length`, `area`, `volume`, `unit`, `haul`, `weight`, `time`, `lump_sum`, `other` |
| `aliases` | json | `["M3","m³","mt3"]`, para reconocerla al importar Excel |
| `decimals` | tinyint | Redondeo por defecto (`ud` = 0) |
| `support_template_id` | fk null | Plantilla de hoja de soporte inicial |

### `support_templates` — plantillas de hoja de soporte
`id`, `team_id` null, `name`, `nature`, `columns` json (lista de `{key, label, data_type, formula}`), timestamps.

Ejemplo para volumen: `descripcion`, `largo`, `ancho`, `alto`, `cantidad = largo*ancho*alto`.

### `sections`
| Columna | Tipo | Nota |
|---|---|---|
| `id` | bigint | |
| `project_id` | fk | |
| `kind` | string | `base`, `new_items` (NP), `price_increase`, `economic_balance`, `custom` |
| `name` | string | |
| `color` | string(7) null | Leyenda |
| `position` | int | Orden de las secciones |
| `copied_from_section_id` | fk null | "Duplicar todo lo del base" |

Las secciones **AC** y **RC** no son tablas: son vistas sobre `quantity_changes`. Así las opciones de "Consolidar" de la pestaña Vistas son solo de presentación y no tocan datos.

### `budget_items` — capítulos y partidas
| Columna | Tipo | Nota |
|---|---|---|
| `id` | bigint | |
| `project_id` | fk | |
| `section_id` | fk | |
| `parent_id` | fk self null | Jerarquía (sangría) |
| `position` | int | Orden entre hermanos |
| `depth` | tinyint | Nivel, para dibujar la sangría sin recursión |
| `path` | string | Ruta materializada (`0001.0003.0002`) para ordenar el árbol completo y sumar capítulos con un `LIKE` |
| `kind` | string | `chapter`, `item` |
| `code` | string null | "1.1.3" |
| `description` | text | |
| `unit_id` | fk units null | Solo partidas |
| `unit_label` | string null | Texto original del Excel, por si no se reconoce la unidad |
| `unit_price` | decimal(20,4) null | |
| `original_quantity` | decimal(20,4) null | Cantidad contractual original |
| `formula` | json null | Partida calculada (ITBIS, % de otra, % del subtotal): `{type, refs, rate}` |
| `source_item_id` | fk self null | Partida del base de la que se copió (secciones duplicadas) |
| `created_in_cubication_id` | fk null | Para NP: en qué cubicación apareció |
| `notes` | text null | Notas / observaciones |
| `style` | json null | Fuente, color, mayúsculas |
| `lock_version` | int | |
| timestamps | | |

Índices: (`project_id`, `path`), (`project_id`, `section_id`), `parent_id`.

**Reglas**
- Un `chapter` no tiene `unit_id`, `unit_price` ni `original_quantity`: su monto es la suma de sus hijos.
- No se puede borrar un `item` que tenga `support_lines` o `quantity_changes` (RN-08). Por eso no lleva soft delete: o se borra porque nunca se usó, o no se borra.
- Corrección de origen (modo edición contractual): cambia `original_quantity` / `unit_price` directamente, queda en `activity_log` y dispara el recálculo de las cubicaciones no certificadas.

### `quantity_changes` — AC / RC
| Columna | Tipo | Nota |
|---|---|---|
| `id` | bigint | |
| `project_id` | fk | |
| `budget_item_id` | fk | |
| `effective_cubication_id` | fk cubications | Desde qué cubicación rige |
| `delta` | decimal(20,4) | + aumento / − reducción. Produce el "3000−1000−500" |
| `reason` | text null | "Razón para el cambio" |
| `addendum_id` | fk null | Si quedó formalizado en una adenda (presupuesto reformulado N) |
| `created_by` | fk users | |
| timestamps | | |

### `addenda`
| Columna | Tipo | Nota |
|---|---|---|
| `id` | bigint | |
| `project_id` | fk | |
| `number` | smallint | Unique por proyecto (I, II…) |
| `kind` | string | `manual`, `as_built` |
| `signed_on` | date null | |
| `amount` | decimal(20,2) null | Monto adendado |
| `extension_days` | int null | |
| `new_end_date` | date null | Nueva vigencia |
| `effective_cubication_id` | fk null | |
| `status` | string | `draft`, `approved` |
| `notes` | text null | |
| timestamps | | |

### `inflation_rates`
`project_id`, `period` (date, primer día del mes), `factor` decimal(10,6). Unique(`project_id`,`period`). Sin filas, el factor es 1.

---

## 6. Cubicaciones y soportes (el núcleo)

### `cubications`
| Columna | Tipo | Nota |
|---|---|---|
| `id` | bigint | |
| `project_id` | fk | |
| `number` | smallint | Unique por proyecto. Define el orden: todo "anterior" se calcula por `number` |
| `period_from`, `period_to` | date | |
| `cut_date` | date | "Fecha cubicación" |
| `addendum_id` | fk null | Adenda vigente en el encabezado |
| `status` | string | `draft` → `submitted` → `in_reconciliation` → `approved` → `certified` |
| `submitted_at`, `approved_at`, `certified_at` | timestamp null | Para los tiempos del panel |
| `paid_on` | date null | Fecha de pago. Si falta al certificar → advertencia permanente |
| `payment_reference` | string null | |
| `certified_by` | fk users null | |
| `is_final` | bool | Cubicación final |
| `totals` | json | Caché: monto actual, acumulado, descuentos, neto a pagar |
| `lock_version` | int | |
| timestamps | | |

**Estados y transiciones**

```
draft ──submit──▶ submitted ──review──▶ in_reconciliation ──approve (todas las entidades)──▶ approved ──certify──▶ certified
  ▲                    │                       │                                              │
  └────── reabrir ─────┴────── cambio de datos ┴──────── cambio en esta o en una anterior ───┘
certified ──uncertify (solo el dueño)──▶ approved
```

Reglas:
- Solo puede haber **una** cubicación no certificada… **(por confirmar)**. El documento deja abierta la posibilidad de trabajar la N+1 mientras la N se paga. El modelo soporta ambas cosas.
- Certificar N exige que N−1 esté `certified`.
- Cualquier cambio que altere los saldos de N (o de una anterior abierta) borra las aprobaciones vigentes de N y la regresa a `in_reconciliation`.

### `cubication_status_events`
`cubication_id`, `from_status`, `to_status`, `user_id`, `project_party_id`, `comment` null, `created_at`. Es el historial de sometimientos y conciliaciones que alimenta las métricas de tiempo del panel.

### `cubication_approvals`
| Columna | Tipo | Nota |
|---|---|---|
| `id` | bigint | |
| `cubication_id` | fk | |
| `project_party_id` | fk | Entidad que aprueba |
| `user_id` | fk | |
| `approved_at` | timestamp | |
| `balances_hash` | string(64) | Huella de los saldos aprobados: si cambia, la aprobación es inválida |
| `invalidated_at` | timestamp null | |
| `invalidation_reason` | string null | |

¿Qué entidades deben aprobar? Se configura en `projects.settings.required_approvers` (ej. `["supervisor","client"]`) **(por confirmar)**.

### `support_columns` — columnas de la hoja de soporte de una partida
| Columna | Tipo | Nota |
|---|---|---|
| `id` | bigint | |
| `budget_item_id` | fk | |
| `key` | string | Identificador estable (`largo`) |
| `label` | string | |
| `data_type` | string | `text`, `number`, `money`, `date`, `station` (estación 0+120.50), `formula` |
| `formula` | string null | Expresión entre columnas: `largo*ancho*alto` |
| `is_quantity` | bool | La columna cuyo valor es la cantidad de la línea (una por hoja) |
| `position` | int | |

Se crean al importar copiando la `support_template` de la unidad, y luego se pueden editar.

### `support_lines` — líneas de metrado
| Columna | Tipo | Nota |
|---|---|---|
| `id` | bigint | |
| `project_id` | fk | Denormalizado para filtrar y autorizar rápido |
| `budget_item_id` | fk | |
| `cubication_id` | fk | Cubicación a la que pertenece la línea |
| `position` | int | |
| `line_date` | date null | |
| `description` | string null | |
| `values` | json | `{ "largo": "12.5", "ancho": "0.6", ... }` |
| `quantity` | decimal(20,4) | Resultado calculado (se guarda para sumar rápido) |
| `origin` | string | `manual`, `semi_auto`, `auto` (cubicación automática) |
| `created_by` | fk users | |
| `lock_version` | int | |
| timestamps, soft deletes | | El soft delete deja rastro; las líneas de cubicaciones certificadas no se pueden borrar |

Índices: (`budget_item_id`, `cubication_id`), (`project_id`, `cubication_id`).

Una "descubicación" es una línea con cantidad negativa en la cubicación actual. No se borra lo pasado.

### `cubication_item_balances` — saldos materializados
| Columna | Tipo | Nota |
|---|---|---|
| `cubication_id` | fk | |
| `budget_item_id` | fk | |
| `contract_quantity` | decimal(20,4) | Original + cambios vigentes en N |
| `unit_price` | decimal(20,4) | Congelado al certificar |
| `previous_quantity` | decimal(20,4) | |
| `current_quantity` | decimal(20,4) | |
| `to_date_quantity` | decimal(20,4) | |
| `contract_amount`, `previous_amount`, `current_amount`, `to_date_amount` | decimal(20,2) | |
| `inflation_factor` | decimal(10,6) | |
| `is_frozen` | bool | true al certificar |

PK(`cubication_id`, `budget_item_id`). Las columnas de % de la grilla se calculan al vuelo.

Se recalcula con un job `RecalculateCubicationBalances(project, fromNumber)` para todas las cubicaciones abiertas con `number ≥ fromNumber`.

### `deduction_rules` y `cubication_deductions` — retenciones **(por confirmar con el cliente)**
- `deduction_rules`: `project_id`, `name` ("Amortización anticipo", "Retención garantía 5 %", "ITBIS", "ISR"), `kind` (`percentage`, `fixed`, `advance_amortization`), `rate` decimal(8,4) null, `base` (`gross`, `subtotal`, `item_formula`), `cap_amount` decimal(20,2) null (tope, ej. el anticipo), `position`.
- `cubication_deductions`: `cubication_id`, `deduction_rule_id`, `base_amount`, `amount`. Se congela al certificar.

---

## 7. Anexos, expediente y plantillas

### `attachments` — polimórfica
| Columna | Tipo | Nota |
|---|---|---|
| `id` | bigint | |
| `project_id` | fk | |
| `attachable_type`, `attachable_id` | morph | `support_line`, `cubication`, `project`… |
| `kind` | string | `image`, `video`, `document`, `other` |
| `disk`, `path` | string | S3 o almacenamiento local |
| `original_name`, `mime_type` | string | |
| `size` | bigint | |
| `page_count` | int null | Para el índice del expediente |
| `in_photo_report` | bool | Seleccionada para el informe fotográfico |
| `caption` | string null | |
| `position` | int | |
| `uploaded_by` | fk users | |
| timestamps, soft deletes | | |

Mover o copiar anexos = actualizar o duplicar la fila (el archivo físico se reutiliza).

### `document_types` y `project_required_documents`
- `document_types`: `id`, `team_id` null (null = del sistema: "Certificación CODIA", "Certificación DGII", "TSS"…), `name`.
- `project_required_documents`: `project_id`, `document_type_id`, `include_by_default` bool, `reuse_previous` bool.
- `cubication_documents`: `cubication_id`, `document_type_id`, `attachment_id` null, `included` bool. Si `included` y sin archivo → alerta al generar el expediente.

### `document_templates`
`id`, `team_id` null (null = predeterminada del sistema), `kind` (`cover_letter`, `cubication_header`, `cubication_footer`, `summary`, `retentions_report`, `index`, `separator`, `support_header_base`, `support_footer_base`, `support_header_np`, `support_footer_np`, `photo_report`, `custom`), `name`, `content` json (bloques con variables `{{cubicacion.numero}}`, `{{cubicacion.monto_actual}}`…), timestamps.

`project_document_templates`: `project_id`, `kind`, `document_template_id`. Qué plantilla usa el proyecto para cada pieza.

### `dossier_layouts` y `cubication_dossiers` — expediente
- `dossier_layouts`: `project_id`, `items` json (orden: `[{type:"template",ref:...},{type:"cubication"},{type:"supports"},{type:"document",ref:...}]`), `apply_to_future` bool.
- `cubication_dossiers`: `cubication_id`, `version`, `attachment_id` (PDF generado), `page_count`, `generated_by`, `generated_at`. Es el historial de expedientes.

---

## 8. Colaboración y auditoría

### `comments`
`id`, `project_id`, `commentable_type`/`commentable_id` (`budget_item` o `support_line`), `parent_id` null, `user_id`, `body` text, `edited_at` null, timestamps, soft deletes.

Así se ve "todos los chats de la partida" (`commentable = item` + los de sus líneas) o "solo los de la línea".

### `comment_mentions`
`comment_id`, `user_id`. Genera la notificación.

### `notifications` (tabla estándar de Laravel)
Se usa la de `php artisan make:notifications-table`. El `data` json guarda `project_id`, `subject` y `url` para llevar directo a la modificación.

### `notification_preferences`
`user_id`, `project_id` null (null = global), `event` (`template.changed`, `cubication.submitted`, `cubication.approved`, `cubication.certified`, `comment.mention`…), `via_mail` bool, `via_app` bool.

### `activity_log`
`id`, `project_id` null, `user_id` null, `subject_type`/`subject_id`, `event` (`created`, `updated`, `deleted`, `status_changed`…), `changes` json (`old`/`new`), `batch_uuid`, `created_at`.

Se puede usar `spatie/laravel-activitylog` y agregarle `project_id`.

---

## 9. Créditos, planes y pagos

> Decisión del repo: los créditos son **de la organización** (así lo muestra la pantalla de admin). El documento del cliente dice "del usuario" **(por confirmar)**.

### `plans`
`id`, `code` (`basic`, `premium`), `name`, `pricing` json (fórmula de créditos: base fija + por partida + por millón de monto contractual) **(por confirmar)**, `features` json, `period_months` (3), `is_active`.

### `credit_transactions` — libro mayor (nunca se edita, solo se agregan filas)
| Columna | Tipo | Nota |
|---|---|---|
| `id` | bigint | |
| `team_id` | fk | |
| `type` | string | `purchase`, `activation`, `renewal`, `refund`, `admin_grant`, `adjustment` |
| `amount` | int | + entra / − sale |
| `balance_after` | int | Saldo después del movimiento |
| `project_id` | fk null | |
| `payment_id` | fk null | |
| `created_by` | fk users null | El admin, si fue asignación manual |
| `description` | string null | |
| `created_at` | timestamp | |

El saldo es `teams.credit_balance` (caché), que se actualiza en la misma transacción de BD que el movimiento, con `SELECT ... FOR UPDATE` para evitar carreras.

### `project_activations`
`project_id`, `plan_id`, `credits`, `starts_at`, `ends_at`, `credit_transaction_id`. Un proyecto activo tiene una activación vigente. La renovación crea otra fila.

### `payments`
`id`, `team_id`, `provider` (`azul`, `cardnet`, `stripe`… **por confirmar**), `external_id`, `amount` decimal(20,2), `currency`, `credits`, `status` (`pending`, `paid`, `failed`, `refunded`), `paid_at`, `meta` json, `fiscal_receipt` (NCF) null, timestamps.

### `ad_slots` y `ads` (panel admin)
- `ad_slots`: `key` (`landing_banner`…), `name`, `size`.
- `ads`: `ad_slot_id`, `title`, `image_path`, `url`, `starts_at`, `ends_at`, `is_active`.

---

## 10. Qué cambia en el código existente

1. `teams`: agregar `tax_id`, `logo_path`, `status` y `credit_balance`.
2. `users`: agregar `first_name`, `last_name`, `avatar_path`, `theme`. Dejar `name` como accessor o columna sincronizada para no romper el kit.
3. **No** usar `BelongsToTeam` en `projects` ni en nada que cuelgue del proyecto. Sí usarlo en `groups`, `label_definitions`, `units` (personalizadas), `document_types`, `document_templates`, `credit_transactions` y `payments`.
4. Nuevo `App\Projects\CurrentProject` (como `CurrentTeam`), resuelto por el middleware `EnsureProjectAccess` desde la ruta `/{current_team}/proyectos/{project:ulid}`.
5. Nuevo enum `ProjectPermission` y `ProjectPolicy`.
6. Servicios de dominio (`app/Domain/Cubication/...`): `RecalculateBalances`, `SubmitCubication`, `ApproveCubication`, `CertifyCubication`, `ApplyQuantityChange`, `AutoCubicate`. Toda la lógica de reglas vive aquí, no en controladores.

---

## 11. Orden sugerido de migraciones

| Paso | Tablas | Habilita |
|---|---|---|
| 1 | cambios en `users` / `teams`, `groups`, `group_members` | Organización y grupos |
| 2 | `projects`, `project_parties`, `project_members`, `project_invitations`, `label_definitions`, `project_labels` | Proyectos compartidos y permisos |
| 3 | `units`, `support_templates`, `sections`, `budget_items` | Presupuesto e importación de Excel |
| 4 | `plans`, `credit_transactions`, `project_activations`, `payments` | Pendientes → activación (la pantalla 05 ya diseñada) |
| 5 | `cubications`, `support_columns`, `support_lines`, `cubication_item_balances`, `cubication_status_events`, `cubication_approvals` | El núcleo: cubicar, aprobar, certificar |
| 6 | `quantity_changes`, `addenda`, `inflation_rates`, `deduction_rules`, `cubication_deductions` | Cambios contractuales y retenciones |
| 7 | `attachments`, `document_types`, `project_required_documents`, `cubication_documents`, `document_templates`, `project_document_templates`, `dossier_layouts`, `cubication_dossiers` | Anexos y expediente PDF |
| 8 | `comments`, `comment_mentions`, `notifications`, `notification_preferences`, `activity_log`, `ad_slots`, `ads` | Colaboración, auditoría y anuncios |

---

## 12. Preguntas abiertas que afectan el modelo

1. **Créditos:** ¿de la organización o del usuario? ¿Cuál es la fórmula exacta (base, por partida, por monto)? ¿Qué pasa si vencen los 3 meses sin renovar?
2. **Aprobadores:** ¿qué entidades deben aprobar, y en orden o en paralelo?
3. **¿Se puede abrir la cubicación N+1** mientras la N espera el pago?
4. **Retenciones:** ¿qué conceptos, qué porcentajes, y cómo se amortiza el anticipo?
5. **Moneda:** ¿una por proyecto, o puede haber partidas en otra moneda con tasa de cambio?
6. **Sobre-ejecución:** ¿se permite cubicar más del 100 % sin un AC registrado?
7. **Inflación:** ¿el factor se aplica por el mes de la línea de soporte o por el mes de la cubicación? ¿Sobre el P.U. o sobre el monto?
8. **Papeles:** ¿una misma organización puede tener dos papeles en un proyecto (por ejemplo, contratante que también supervisa)?
9. **Proyecto creado por un usuario sin organización:** ¿se le crea un team personal (el kit ya soporta `is_personal`)?
