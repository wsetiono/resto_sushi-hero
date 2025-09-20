// Reservation page functionality
document.addEventListener("DOMContentLoaded", () => {
  const reservationForm = document.getElementById("reservationForm")
  const dateInput = document.getElementById("date")

  // Set minimum date to today
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0]
    dateInput.setAttribute("min", today)
  }

  // Declare validateForm function
  function validateForm(form) {
    // Example validation logic
    const name = form.name.value.trim()
    const date = form.date.value.trim()
    const time = form.time.value.trim()
    const guests = form.guests.value.trim()
    const phone = form.phone.value.trim()

    if (!name || !date || !time || !guests || !phone) {
      alert("Harap isi semua field!")
      return false
    }

    return true
  }

  // Declare showSuccessMessage function
  function showSuccessMessage(message) {
    alert(message)
  }

  if (reservationForm) {
    reservationForm.addEventListener("submit", function (e) {
      e.preventDefault()

      if (validateForm(this)) {
        // Simulate form submission
        const formData = new FormData(this)
        const reservationData = {}

        for (const [key, value] of formData.entries()) {
          reservationData[key] = value
        }

        console.log("Reservation Data:", reservationData)

        // Show success message
        showSuccessMessage("Reservasi berhasil dibuat! Kami akan menghubungi Anda dalam 1 jam.")

        // Reset form
        this.reset()

        // Redirect to WhatsApp for confirmation
        setTimeout(() => {
          const message = `Halo Sushi Hero, saya baru saja membuat reservasi:
Nama: ${reservationData.name}
Tanggal: ${reservationData.date}
Waktu: ${reservationData.time}
Jumlah Tamu: ${reservationData.guests}
Telepon: ${reservationData.phone}`

          const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`
          window.open(whatsappUrl, "_blank")
        }, 2000)
      }
    })
  }

  // Dynamic time slot availability (example)
  const timeSelect = document.getElementById("time")
  const dateSelect = document.getElementById("date")

  if (timeSelect && dateSelect) {
    dateSelect.addEventListener("change", function () {
      const selectedDate = new Date(this.value)
      const today = new Date()
      const isToday = selectedDate.toDateString() === today.toDateString()

      // Disable past time slots for today
      if (isToday) {
        const currentHour = today.getHours()
        const options = timeSelect.querySelectorAll("option")

        options.forEach((option) => {
          if (option.value) {
            const optionHour = Number.parseInt(option.value.split(":")[0])
            if (optionHour <= currentHour) {
              option.disabled = true
              option.textContent += " (Tidak tersedia)"
            } else {
              option.disabled = false
              option.textContent = option.textContent.replace(" (Tidak tersedia)", "")
            }
          }
        })
      }
    })
  }
})
