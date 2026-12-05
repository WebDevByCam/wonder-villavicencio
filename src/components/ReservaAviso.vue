<!--
  TEMPORAL DICIEMBRE: aviso de reservas por WhatsApp.
  Mismo diseño que el pop-up de link.wondervillavicencio.com (src/link).
  Se abre desde los botones de reserva con useReservaAviso().abrir().
  Cuando se vuelva a la reserva online, basta con descomentar los enlaces originales
  en cada componente; este componente puede quedarse montado sin problema.
-->
<template>
  <div class="reserva-aviso" id="reserva-aviso" :class="{ 'is-open': abierto }" :aria-hidden="!abierto">
    <div class="reserva-aviso__backdrop" @click="cerrar"></div>
    <div class="reserva-aviso__card" role="dialog" aria-modal="true" aria-labelledby="reserva-aviso-titulo" aria-describedby="reserva-aviso-texto">
      <button class="reserva-aviso__close" type="button" aria-label="Cerrar aviso" ref="botonCerrar" @click="cerrar">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
      <div class="reserva-aviso__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/><path d="M12 11.8l1 2 2.2.32-1.6 1.56.38 2.2L12 16.84l-1.98 1.04.38-2.2-1.6-1.56 2.2-.32z"/></svg>
      </div>
      <p class="reserva-aviso__eyebrow">Temporada de diciembre</p>
      <h2 class="reserva-aviso__title" id="reserva-aviso-titulo">¡Diciembre es para brillar! ✨</h2>
      <p class="reserva-aviso__text" id="reserva-aviso-texto">
        Durante todo el mes de <strong>diciembre</strong>, nuestras reservas se realizarán únicamente por
        <strong>WhatsApp</strong>. Escríbenos y con gusto te ayudamos a apartar tu cita para que luzcas
        espectacular en estas fiestas.
      </p>
      <a class="reserva-aviso__phone" href="tel:+573150777799">315 077 7799</a>
      <a class="reserva-aviso__cta" href="https://wa.me/573150777799?text=Hola%20Wonder%2C%20quiero%20reservar%20una%20cita%20para%20diciembre." target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
        <span>Reservar por WhatsApp</span>
      </a>
      <p class="reserva-aviso__note">Gracias por elegirnos. ¡Te esperamos en Wonder! 💛</p>
    </div>
  </div>
</template>

<script setup lang="ts">
const { abierto, cerrar } = useReservaAviso()
const botonCerrar = ref<HTMLButtonElement | null>(null)
let ultimoFoco: HTMLElement | null = null

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && abierto.value) cerrar()
}

watch(abierto, (valor) => {
  if (!import.meta.client) return
  document.body.style.overflow = valor ? 'hidden' : ''
  if (valor) {
    ultimoFoco = document.activeElement as HTMLElement | null
    nextTick(() => botonCerrar.value?.focus())
  } else {
    ultimoFoco?.focus()
  }
})

onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<style>
/* =========================================================
   TEMPORAL DICIEMBRE: aviso de reservas por WhatsApp
   (pop-up blanco con los acentos dorados de la marca)
   ========================================================= */
.reserva-aviso{
  position:fixed;
  inset:0;
  z-index:3000;
  display:flex;
  align-items:center;
  justify-content:center;
  padding:20px;
  opacity:0;
  visibility:hidden;
  transition:opacity .25s ease, visibility .25s ease;
}
.reserva-aviso.is-open{opacity:1;visibility:visible}
.reserva-aviso__backdrop{
  position:absolute;
  inset:0;
  background:rgba(17,17,17,.62);
  -webkit-backdrop-filter:blur(4px);
  backdrop-filter:blur(4px);
}
.reserva-aviso__card{
  position:relative;
  width:100%;
  max-width:400px;
  max-height:calc(100vh - 40px);
  overflow-y:auto;
  padding:42px 28px 28px;
  border-radius:20px;
  background:#fff;
  color:#231f20;
  text-align:center;
  font-family:'Segoe UI', Inter, system-ui, -apple-system, Roboto, Arial, sans-serif;
  box-shadow:0 24px 60px rgba(0,0,0,.35);
  transform:translateY(18px) scale(.97);
  transition:transform .32s cubic-bezier(.2,.8,.2,1);
}
.reserva-aviso.is-open .reserva-aviso__card{transform:none}
.reserva-aviso__card::before{
  content:"";
  position:absolute;
  top:0;left:0;right:0;
  height:5px;
  background:linear-gradient(90deg, #c29a3c, #f0d67c, #d6b86c);
}
.reserva-aviso__close{
  position:absolute;
  top:12px;right:12px;
  width:36px;height:36px;
  display:flex;align-items:center;justify-content:center;
  border:0;border-radius:50%;
  background:transparent;
  color:#8a8a8a;
  cursor:pointer;
  transition:background .2s ease, color .2s ease;
}
.reserva-aviso__close:hover,
.reserva-aviso__close:focus-visible{background:#f7f1e3;color:#231f20}
.reserva-aviso__close:focus-visible{outline:2px solid #d6b86c;outline-offset:2px}
.reserva-aviso__icon{
  width:66px;height:66px;
  margin:0 auto 16px;
  display:flex;align-items:center;justify-content:center;
  border-radius:50%;
  background:#faf5e8;
  border:1px solid rgba(214,184,108,.55);
  color:#c29a3c;
}
.reserva-aviso__eyebrow{
  margin:0 0 6px;
  font-size:.74rem;
  font-weight:700;
  letter-spacing:.2em;
  text-transform:uppercase;
  color:#b8923a;
}
.reserva-aviso__title{
  margin:0 0 14px;
  font-size:1.5rem;
  line-height:1.25;
  font-weight:800;
  font-style:normal;
  color:#231f20;
}
.reserva-aviso__text{
  margin:0 0 20px;
  font-size:.98rem;
  line-height:1.6;
  color:#555;
}
.reserva-aviso__text strong{color:#231f20}
.reserva-aviso__phone{
  display:inline-block;
  margin-bottom:20px;
  padding:10px 20px;
  border-radius:12px;
  border:1px dashed #d6b86c;
  background:#faf5e8;
  color:#231f20;
  font-size:1.3rem;
  font-weight:800;
  letter-spacing:.06em;
  text-decoration:none;
}
.reserva-aviso__phone:hover{background:#f5ecd4}
.reserva-aviso__cta{
  display:flex;
  align-items:center;
  justify-content:center;
  gap:10px;
  width:100%;
  padding:14px 20px;
  border-radius:12px;
  background:#111;
  color:#fff;
  font-size:1rem;
  font-weight:700;
  letter-spacing:.03em;
  text-decoration:none;
  box-shadow:0 10px 24px rgba(17,17,17,.25);
  transition:transform .15s ease, background-color .2s ease;
}
.reserva-aviso__cta svg{color:#25D366;flex-shrink:0}
.reserva-aviso__cta:hover{background:#2b2b2b;transform:translateY(-2px)}
.reserva-aviso__cta:focus-visible{outline:2px solid #d6b86c;outline-offset:3px}
.reserva-aviso__note{
  margin:16px 0 0;
  font-size:.86rem;
  font-style:italic;
  color:#9a9a9a;
}
@media (max-width:420px){
  .reserva-aviso__card{padding:40px 22px 24px}
  .reserva-aviso__title{font-size:1.32rem}
}
@media (prefers-reduced-motion:reduce){
  .reserva-aviso,
  .reserva-aviso__card,
  .reserva-aviso__cta{transition:none}
}
</style>
