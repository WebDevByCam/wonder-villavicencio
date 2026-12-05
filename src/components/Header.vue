<template>
  <header>
    <div class="logo">
      <NuxtLink to="#"><NuxtImg src="/images/logo.png" alt="Wonder Villavicencio Logo" /></NuxtLink>
    </div>
    <!-- NAVEGACIÓN -->
    <nav>
      <NuxtLink to="#servicios">SERVICIOS</NuxtLink>
      <NuxtLink to="#nosotros">NOSOTROS</NuxtLink>
      <NuxtLink to="#contacto">CONTACTO</NuxtLink>
    </nav>
    <!-- BOTÓN RESERVA: ENLACE ORIGINAL.
         TEMPORAL DICIEMBRE: para volver a la reserva online, descomentar este enlace
         y borrar el botón "TEMPORAL DICIEMBRE" de abajo.
    <a id="nav-reserva" href="https://app.sari-plus.com/reservationOnline?owner=e6d5ccae-f69a-493e-bcb8-00a901a60592" class="book-now" target="_blank" aria-label="Haz tu reserva en línea">
      RESERVAR <i class="fa-regular fa-calendar"></i>
    </a>
    -->
    <!-- TEMPORAL DICIEMBRE: abre el aviso de reservas por WhatsApp -->
    <a id="nav-reserva" href="#reserva-aviso" class="book-now" role="button" aria-haspopup="dialog" aria-label="Haz tu reserva" @click.prevent="abrirAvisoReserva">
      RESERVAR <i class="fa-regular fa-calendar"></i>
    </a>
  </header>
</template>

<script setup lang="ts">
// TEMPORAL DICIEMBRE: aviso de reservas por WhatsApp
const { abrir: abrirAvisoReserva } = useReservaAviso()
</script>

<style scoped>
/* Styles are in main.scss */
</style>