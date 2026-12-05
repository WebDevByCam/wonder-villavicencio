<template>
  <div>
    <Header />
    <main>
      <Hero />
      <Services />
      <Testimonials />
      <WorksGallery />
      <PrideSection />
    </main>
    <Footer />
    <FloatingButtons />
    <!-- TEMPORAL DICIEMBRE: pop-up "reservas por WhatsApp" que abren los botones de reserva -->
    <ReservaAviso />
  </div>
</template>

<script setup lang="ts">
// Importar componentes si es necesario, pero Nuxt los auto-importa
</script>

<style>
/* Importar estilos globales */
@import '~/assets/styles/main.scss';
</style>