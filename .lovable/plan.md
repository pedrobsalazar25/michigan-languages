# Panel de administración para inscripciones

## Lo que tendrás

- **URL del admin:** `/admin` (login en `/admin/login`)
- **Usuario y contraseña:** los creas tú la primera vez. No vienen "por defecto" — por seguridad, tú registras tu propio email + contraseña y ese usuario queda marcado como admin.
- **Cómo funciona el primer admin:** en `/admin/login` aparecerá un botón **"Crear cuenta admin"** que solo está activo mientras no exista ningún admin. Lo usas una vez con tu email/contraseña y queda bloqueado para el resto.

## Flujo completo

1. **Formulario de inscripción** (público): además de abrir WhatsApp/email como ahora, guarda la inscripción en la base de datos con estado `pendiente`.
2. **`/admin`** (protegido): tabla con todas las inscripciones — nombre, teléfono, curso, horario, fecha, estado, método de pago, comprobante.
3. **Marcar como pagado:** en cada fila, botón "Marcar como pagado" abre un diálogo con:
   - Método de pago (Pago móvil, Transferencia, Divisas, Zelle)
   - Subida de imagen del comprobante
4. **Asientos:** `course_seats.available_seats` baja **solo cuando** el estado cambia a `pagado` (no al recibir la inscripción). Si revertes a pendiente, el cupo regresa.
5. **Tiempo real:** la tabla se actualiza sola cuando entra una nueva inscripción.

## Backend (Lovable Cloud)

**Tablas nuevas**
- `registrations` — curso, nombre, teléfono, horario, estado (`pendiente` | `pagado`), método de pago, URL del comprobante, fechas.
- `user_roles` + enum `app_role` + función `has_role()` — patrón seguro estándar (los roles nunca van en `profiles` para evitar escalada de privilegios).

**Storage**
- Bucket privado `payment-proofs`. Solo admins pueden leer/escribir; las imágenes se sirven vía URLs firmadas.

**Trigger**
- Al pasar `pendiente → pagado`: decrementa `course_seats.available_seats` de forma atómica (no baja de 0).
- Al revertir o borrar una inscripción pagada: incrementa de vuelta.

**RLS**
- Cualquiera puede INSERT en `registrations` (para que el formulario público funcione).
- Solo admins pueden SELECT / UPDATE / DELETE.

## Notas técnicas

- Auth por email + contraseña, con auto-confirm activado para que puedas entrar inmediatamente sin verificar email.
- El decremento de cupos vive en un trigger de Postgres, no en el cliente — imposible de manipular desde el navegador.
- Los comprobantes se guardan en bucket privado y se sirven con URLs firmadas que caducan.

Aprueba el plan y lo construyo, luego te confirmo aquí los pasos exactos para crear tu cuenta admin.
