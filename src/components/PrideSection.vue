<template>
  <section class="pride-service-section">
    <!-- Sección Original de About -->
    <div class="pride-service-container">
      <div class="pride-text">
        <h3>Estamos orgullosos de nuestro servicio</h3>
        <p>
          Descubre un Oasis de belleza con nosotros, donde cada detalle ha sido cuidadosamente diseñado y pensado en ti. Dedica tiempo a cuidarte y sumérgete en una experiencia única donde el foco principal eres tú.
        </p>
        <p>
          Relájate y renueva tu belleza con nuestros servicios especializados, porque para nosotros tu bienestar es nuestra prioridad. Ven a visitarnos, somos <strong>Wonder Villavicencio.</strong>
          <br />
        </p>
        <a href="#servicios" class="view-services-btn">Ver Servicios</a>
      </div>
    </div>

    <!-- Sección de Ubicaciones -->
    <div class="locations-section">
      <h3 class="locations-title">Nuestras Ubicaciones</h3>
      <p class="locations-subtitle">Visita cualquiera de nuestros dos espacios premium</p>

      <div class="locations-grid">
        <!-- Ubicación Buque -->
        <div class="location-card">
          <div class="location-header">
            <h4>Buque</h4>
            <span class="badge">Original</span>
          </div>
          <div class="location-details">
            <p class="location-address">
              <i class="fas fa-map-marker-alt"></i> Cra. 44a #18-16, Villavicencio, Meta
            </p>
            <p class="location-phone">
              <i class="fas fa-phone"></i> <a href="tel:+573150777799">+57 315 077 7799</a>
            </p>
            <p class="location-hours">
              <i class="fas fa-clock"></i> Lunes - Viernes: 9:00 AM - 6:00 PM<br>
              <span style="margin-left: 28px;">Sábado: 9:00 AM - 5:00 PM</span>
            </p>
          </div>
          <div class="location-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3979.4172693103264!2d-73.6437977!3d4.1380342!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3e2f7519abb42b%3A0xc4f2a69c86a8f2d2!2sWonder%20Nails!5e0!3m2!1ses-419!2sco!4v1741835889034!5m2!1ses-419!2sco"
              width="100%"
              height="300"
              style="border-radius: 8px; border: none;"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              title="Ubicación Buque"
            ></iframe>
          </div>
          <!-- ENLACE ORIGINAL. TEMPORAL DICIEMBRE: para volver a la reserva online, descomentar
               este enlace y borrar el botón "TEMPORAL DICIEMBRE" de abajo.
          <a href="https://agenda.kumbio.com/wonder-nails-1212" target="_blank" class="reserve-btn">Reservar Cita</a>
          -->
          <!-- TEMPORAL DICIEMBRE: abre el aviso de reservas por WhatsApp -->
          <a href="#reserva-aviso" class="reserve-btn" role="button" aria-haspopup="dialog" @click.prevent="abrirAvisoReserva">Reservar Cita</a>
        </div>

        <!-- Ubicación Caudal -->
        <div class="location-card">
          <div class="location-header">
            <h4>Caudal</h4>
            <span class="badge new">Nueva Sede</span>
          </div>
          <div class="location-details">
            <p class="location-address">
              <i class="fas fa-map-marker-alt"></i> Cra. 30 #46-11, Villavicencio, Meta
            </p>
            <p class="location-phone">
              <i class="fas fa-phone"></i> <a href="tel:+573150777799">+57 315 077 7799</a>
            </p>
            <p class="location-hours">
              <i class="fas fa-clock"></i> Lunes - Sábado: 10:00 AM - 8:00 PM<br>
              <span style="margin-left: 28px;">Domingo: Cerrado</span>
            </p>
          </div>
          <div class="location-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3979.308478764025!2d-73.63918679999999!3d4.1596284!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3e2d0724e76113%3A0x96ee4bc87caba68e!2sWonder%20Caudal!5e0!3m2!1ses-419!2sco!4v1784178477057!5m2!1ses-419!2sco"
              width="100%"
              height="300"
              style="border-radius: 8px; border: none;"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="strict-origin-when-cross-origin"
              title="Ubicación Caudal"
            ></iframe>
          </div>
          <!-- ENLACE ORIGINAL. TEMPORAL DICIEMBRE: para volver a la reserva online, descomentar
               este enlace y borrar el botón "TEMPORAL DICIEMBRE" de abajo.
          <a href="https://agenda.kumbio.com/wonder-nails-1212" target="_blank" class="reserve-btn">Reservar Cita</a>
          -->
          <!-- TEMPORAL DICIEMBRE: abre el aviso de reservas por WhatsApp -->
          <a href="#reserva-aviso" class="reserve-btn" role="button" aria-haspopup="dialog" @click.prevent="abrirAvisoReserva">Reservar Cita</a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// TEMPORAL DICIEMBRE: aviso de reservas por WhatsApp
const { abrir: abrirAvisoReserva } = useReservaAviso()
</script>

<style scoped>
/* Ubicaciones Section */
.locations-section {
  padding: 60px 40px;
  text-align: center;
  border-bottom: 2px solid #d6b86c;
}

.locations-title {
  font-size: 36px;
  font-weight: 400;
  margin-bottom: 10px;
  color: #231f20;
}

.locations-subtitle {
  font-size: 16px;
  color: #666;
  margin-bottom: 50px;
}

.locations-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto;
}

.location-card {
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  padding: 25px;
  text-align: left;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  transition: all 0.3s ease;
}

.location-card:hover {
  box-shadow: 0 8px 24px rgba(214, 184, 108, 0.15);
  transform: translateY(-4px);
}

.location-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 2px solid #f0f0f0;
}

.location-header h4 {
  font-size: 24px;
  font-weight: 600;
  margin: 0;
  color: #231f20;
}

.badge {
  display: inline-block;
  background: #f0f0f0;
  color: #666;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.badge.new {
  background: linear-gradient(135deg, #d6b86c, #f0d67c);
  color: #231f20;
}

.location-details {
  margin-bottom: 20px;
}

.location-details p {
  margin: 12px 0;
  font-size: 14px;
  color: #333;
  line-height: 1.6;
}

.location-details i {
  color: #d6b86c;
  width: 20px;
  margin-right: 8px;
}

.location-details a {
  color: #d6b86c;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.location-details a:hover {
  color: #f0d67c;
  text-decoration: underline;
}

.location-map {
  margin: 20px 0;
  border-radius: 8px;
  overflow: hidden;
}

.reserve-btn {
  display: block;
  width: 100%;
  padding: 14px;
  background-color: #231f20;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  text-decoration: none;
  text-align: center;
  transition: all 0.3s ease;
  font-size: 14px;
  letter-spacing: 0.5px;
}

.reserve-btn:hover {
  background-color: #d6b86c;
  color: #231f20;
}

/* Responsive */
@media (max-width: 768px) {
  .locations-section {
    padding: 0px 0px;
  }

  .locations-grid {
    grid-template-columns: 1fr;
    gap: 30px;
    padding: 20px 0px;
  }

  .locations-title {
    font-size: 28px;
  }

  .location-card {
    padding: 10px;
  }
}

/* Estilos originales */
</style>