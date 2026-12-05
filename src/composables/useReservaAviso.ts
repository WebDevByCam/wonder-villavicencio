// TEMPORAL DICIEMBRE: estado compartido del aviso de reservas por WhatsApp.
// Los botones de reserva llaman a `abrir()` y <ReservaAviso /> (montado en pages/index.vue) muestra el pop-up.
// Cuando se vuelva a la reserva online, este archivo puede quedarse aquí sin problema.
export const useReservaAviso = () => {
  const abierto = useState<boolean>('reserva-aviso-abierto', () => false)

  const abrir = () => {
    abierto.value = true
  }

  const cerrar = () => {
    abierto.value = false
  }

  return { abierto, abrir, cerrar }
}
