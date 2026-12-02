# DL FIADOS · Cobra lo que te deben

App de **DL COMPANY -TECHNOLOGY-** para tiendas, emprendedores y vendedores que fían: reemplaza el cuaderno de los fiados y ayuda a recuperar la plata.

- **Inicio:** total que te deben, lo vencido, lo cobrado en el mes, "Para cobrar hoy" y últimos movimientos. Botones rápidos: Anotar fiado, Recibir abono, Nuevo cliente.
- **Clientes:** buscador y filtros (Deben, Vencidos, Al día, No fiar). Cada cliente tiene saldo, cupo máximo opcional, celular, nota, historial y calificación automática:
  - 🟢 **Buen pagador**: paga a tiempo · 🟡 **Regular**: se ha atrasado alguna vez · 🔴 **No fiar**: más de 15 días atrasado o casi siempre paga tarde · ⚪ **Nuevo**.
- **Fiados y abonos:** valor con botones rápidos, qué se llevó y fecha de pago (8, 15, 30 días u otra). Avisa si el cliente está en rojo o si pasa su cupo. Los abonos pagan primero los fiados más viejos. Después de guardar, se puede enviar al cliente el comprobante o el recibo por WhatsApp.
- **Mis productos:** se guardan los productos que más se fían con su precio (Gratis: 8; PRO: ilimitados). Al anotar un fiado se tocan y la app suma el valor y llena "¿Qué se llevó?" (ej. "Arroz libra x2, Aceite"). Se pueden agregar desde el mismo formulario. Se ordenan por los más usados.
- **Aviso diario de cobros:** notificación una vez al día (entre 7 a. m. y 9 p. m.) con los clientes vencidos o que pagan hoy; al tocarla abre la pestaña Cobrar. Funciona con la app cerrada en Chrome Android con la app instalada (Periodic Background Sync); en los demás celulares se muestra el resumen "Cobros de hoy" la primera vez que se abre la app cada día.
- **Cobrar:** los que deben, primero los más atrasados. El botón 📲 Cobrar abre el WhatsApp del cliente con el mensaje listo (tono Amable, Recordatorio o Firme, editable), el detalle de lo que debe y el Nequi / llave Bre-B del negocio.
- **Reportes:** cobrado vs. fiado por mes, los que más deben, mejores pagadores y lista de "no fiar".
- **Más:** nombre del negocio, datos de cobro (Nequi y llave Bre-B), copia en la nube (PRO), copia en archivo, tema claro/oscuro, soporte.
- **Planes:** Gratis (hasta 10 clientes; los mensajes llevan "Enviado con DL FIADOS" con el enlace de la app, lo que sirve de publicidad) y PRO (pago único de $20.000 COP en Colombia o US$6 en Latinoamérica: clientes ilimitados, copia automática en la nube, reportes completos, mensajes sin publicidad; código para hasta 3 celulares).
- **Guía** que se activa sola (empieza en la bienvenida, recorre la app y termina en los planes), con voz, y botón 🧭 Guía siempre visible en el encabezado.
- Funciona sin internet e instalable (PWA). Sin cuenta ni correo.

## Nube (Supabase, proyecto de DL COMANDA PRO)
Tablas `fiados_codigos`, `fiados_fallos` y `fiados_respaldos` (RLS activo, solo se accede por funciones):
- Códigos PRO: `fiados_canjear`, `fiados_verificar`, `fiados_generar`, `fiados_codigos_lista`, `fiados_nota`, `fiados_liberar`, `fiados_desactivar` (admiten la sesión del súper administrador o la clave de DL KIDS).
- Copia en la nube: `fiados_respaldo_guardar` y `fiados_respaldo_leer` (solo desde un celular donde el código esté activo). En la bienvenida, "Ya tengo PRO: recuperar mis datos" activa el código y trae la copia.
- Panel: `fiados_admin_resumen`, `fiados_admin_pro` (plan ilimitado del dueño).
- Visitas: `anotar_visita` / `visitas_resumen` con `p_app = 'fiados'`.

## Panel de administrador
Se abre con `?admin` al final del enlace, tocando 5 veces el logo de DL COMPANY en el pie de página o desde **Más → 🛠️ Panel de administrador**.
- Ingreso con **correo y contraseña** de la cuenta súper administradora (d.l.company.2026@gmail.com, la misma de DL COMANDA PRO).
- **Resumen:** ventas (códigos activados × precio), códigos generados, sin activar, anulados, celulares con PRO, negocios con copia en la nube y activaciones por mes.
- **Códigos:** generar con nota (cliente y celular); **Enviar** abre el chat del cliente con el mensaje de entrega. Buscar, filtrar, editar nota, liberar celulares, anular o reactivar. Muestra qué negocio tiene copia en la nube y cuántos clientes lleva.
- **Visitas:** visitas, anuncios, registros y usuarios activos de los últimos 30 días.

## Pago internacional
Cuando exista el producto "DL FIADOS PRO" en Dodo Payments, pega el enlace en `CFG.DODO_LINK` (index.html). Mientras esté vacío, el botón abre WhatsApp.

## Publicar cambios
Sube la versión de `CACHE` en `sw.js` cada vez que cambies la app.
