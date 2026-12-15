# Prospección · Importes (fase 6)

## Perfil de cliente ideal
- **Quién**: autónomo o empresa de 1 a 5 personas de oficios con visita previa: plomería, electricidad, reformas, pintura,
  aire acondicionado, herrería, impermeabilización.
- **Dónde**: ciudades grandes de México, Colombia, Perú, Chile y Argentina (empezar por México: IVA claro y CFDI como
  segunda venta).
- **Señales** (visibles en Google Maps, Radar Pyme las detecta): ficha con teléfono y WhatsApp, buenas reseñas que mencionan
  "presupuesto" o "cotización", sin web o con una web sin formulario, trabajos en fotos de redes sociales.
- **Dolor**: tarda días en mandar presupuestos, los manda como foto o texto suelto en WhatsApp, pierde trabajos por
  responder tarde y discute cifras porque no hay nada firmado.
- **Quién no**: empresas grandes con ERP o constructoras con departamento de compras; autónomos que solo hacen urgencias
  sin presupuesto previo.
- **Capacidad de pago**: cobra varios trabajos de cierto importe al mes; un solo trabajo ganado por responder antes paga
  la implantación.

## Mensaje de primer contacto (uno a uno, enviado a mano)
Personalizar los corchetes con lo que se ve en su ficha. Nunca envíos masivos; si no responde, como mucho un recordatorio
a los 5 días y nada más.

> Hola, ¿hablo con [NOMBRE DEL NEGOCIO]? Soy Jorge y hago herramientas sencillas para [OFICIO] como tú.
>
> Vi tu ficha en Google Maps y varias reseñas hablan de lo rápido que trabajas. Te escribo por los presupuestos: preparé
> una demo con tu tipo de trabajos en la que dictas lo que ves en la obra y en dos minutos tienes el PDF con tus precios,
> listo para que el cliente lo firme desde su WhatsApp: [ENLACE A LA DEMO]
>
> ¿Te parece si te lo muestro en 10 minutos esta semana? Si no te interesa, me dices y no vuelvo a escribirte.

## Guion de demo de 60 segundos
1. **(0–8 s) El dolor**: "¿Cuánto tardas en pasar a limpio un presupuesto después de la visita? Mira esto."
2. **(8–20 s) Desde la obra**: toco "Baño de la familia Gómez"; las notas se escriben solas como si fuera un audio.
   "Armar presupuesto": aparecen las partidas con tus precios.
3. **(20–28 s) No inventa nada**: "Lo que no está en tu lista queda marcado para que le pongas precio tú." Pongo el precio.
4. **(28–38 s) Enviar**: "Enviar por WhatsApp": el mensaje con el enlace, lo mandas tú desde tu teléfono.
5. **(38–50 s) El cliente**: en otro móvil, el cliente revisa, firma con el dedo y acepta.
6. **(50–60 s) El sello**: vuelvo al panel y cae el sello «Aprobado». Abro el PDF firmado con el anticipo calculado.
   Cierre: "Del 'pásame el presupuesto' al 'sí' en dos minutos. ¿Lo probamos con tus precios?"

**Modo presentación**: en la demo, el botón «Modo presentación» ejecuta este guion solo, con subtítulos y los mismos
tiempos (`src/importes/guion.ts`), incluido el móvil del cliente que firma. «Detener» y «Reiniciar» lo cortan y
dejan la demo como al principio. Útil para grabar el vídeo de una sola toma.

## Piloto de 7 días

Oferta de cierre para quien respondió y vio la demo: probarlo una semana con su negocio real antes de decidir.
Se ofrece en la segunda conversación, nunca en el primer mensaje.

**Reglas comunes**
- Día 0 (30 minutos con el dueño): se acuerdan **una sola cosa que medir**, cómo está hoy y **qué cifra decide si
  sigue**. Se apunta antes de empezar; si no hay datos de partida, se dice y se mide desde cero.
- Mensajes a clientes del negocio: siempre uno a uno, revisados y enviados a mano por una persona.
- Día 7 (20 minutos): se miran los números juntos. Si se alcanzó la cifra, se pasa al presupuesto en PDF (fase 5).
  Si no, se termina sin compromiso: se entregan sus datos exportados y se borran de la demo.
- Límite de preparación por parte de Jorge: [HORAS_MAX_PILOTO] h. Precio del piloto: [PRECIO_PILOTO]
  (gratis o descontado del presupuesto si sigue).

**Qué se prueba**: todos los presupuestos de la semana se hacen con Importes, con el catálogo y los precios del autónomo.

| Qué se mide | Cifra que decide (ejemplo, se ajusta el día 0) |
|---|---|
| Tiempo desde la visita hasta enviar el presupuesto | menos de 1 hora (hoy suele ser de días) |
| Presupuestos firmados por el cliente desde el enlace | 2 o más |
| Partidas que quedaron «pendiente de precio» | cada vez menos (se añaden al catálogo) |

Texto para ofrecerlo:

> Si te parece, lo probamos 7 días con tus precios: me pasas tu lista de trabajos más habituales y esta semana preparas
> todos los presupuestos desde aquí. Al final contamos cuántos enviaste el mismo día y cuántos te firmaron, y decides.

**Antes de ofrecerlo (interno)**: guardar presupuestos en Supabase (hoy el almacén es en memoria y el enlace de firma
se perdería con un despliegue) y cargar su catálogo en `config.ts`.
