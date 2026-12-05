<template>
  <section class="hero">
    <div class="hero-content">
      <p class="subheading">Sé tu mejor versión en</p>
      <h1 class="main-heading"><strong>Wonder Villavicencio</strong></h1>
      <p class="description">Más que belleza, una experiencia!</p>
      <!-- ENLACE ORIGINAL. TEMPORAL DICIEMBRE: para volver a la reserva online, descomentar
           este enlace y borrar el botón "TEMPORAL DICIEMBRE" de abajo.
      <a href="https://app.sari-plus.com/reservationOnline?owner=e6d5ccae-f69a-493e-bcb8-00a901a60592" class="hero-button" target="_blank" aria-label="Haz tu reserva en línea">HAZ TU RESERVA<span>➝</span></a>
      -->
      <!-- TEMPORAL DICIEMBRE: abre el aviso de reservas por WhatsApp -->
      <a href="#reserva-aviso" class="hero-button" role="button" aria-haspopup="dialog" aria-label="Haz tu reserva" @click.prevent="abrirAvisoReserva">HAZ TU RESERVA<span>➝</span></a>
    </div>
  </section>
</template>

<script setup lang="ts">
// TEMPORAL DICIEMBRE: aviso de reservas por WhatsApp
const { abrir: abrirAvisoReserva } = useReservaAviso()
</script>

<style scoped>
/* Styles in main.scss */
</style>