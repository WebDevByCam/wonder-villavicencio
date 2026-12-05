<template>
  <div>
    <a
      href="https://api.whatsapp.com/send?phone=573150777799"
      target="_blank"
      class="floating-btn whatsapp-btn"
      aria-label="WhatsApp"
    >
      <i class="fab fa-whatsapp"></i>
    </a>

    <!-- ENLACE ORIGINAL. TEMPORAL DICIEMBRE: para volver a la reserva online, descomentar
         este enlace y borrar el botón "TEMPORAL DICIEMBRE" de abajo.
    <a
      href="https://app.sari-plus.com/reservationOnline?owner=e6d5ccae-f69a-493e-bcb8-00a901a60592"
      target="_blank"
      class="floating-btn reserva-btn"
      aria-label="Reserva"
    >
      <i class="fas fa-calendar-check"></i>
    </a>
    -->
    <!-- TEMPORAL DICIEMBRE: abre el aviso de reservas por WhatsApp -->
    <a
      href="#reserva-aviso"
      class="floating-btn reserva-btn"
      role="button"
      aria-haspopup="dialog"
      aria-label="Reserva"
      @click.prevent="abrirAvisoReserva"
    >
      <i class="fas fa-calendar-check"></i>
    </a>
  </div>
</template>

<script setup lang="ts">
// TEMPORAL DICIEMBRE: aviso de reservas por WhatsApp
const { abrir: abrirAvisoReserva } = useReservaAviso()
</script>

<style scoped>
/* Estilos en main.scss */
</style>