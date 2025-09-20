// Contact page functionality
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm")

  // Declare validateForm function
  function validateForm(form) {
    // Example validation logic
    const name = form.name.value.trim()
    const email = form.email.value.trim()
    const message = form.message.value.trim()

    if (!name || !email || !message) {
      alert("Harap isi semua field.")
      return false
    }

    return true
  }

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault()

      if (validateForm(this)) {
        // Simulate form submission
        const formData = new FormData(this)
        const contactData = {}

        for (const [key, value] of formData.entries()) {
          contactData[key] = value
        }

        console.log("Contact Data:", contactData)

        // Declare showSuccessMessage function
        function showSuccessMessage(message) {
          alert(message)
        }

        // Show success message
        showSuccessMessage("Pesan Anda berhasil dikirim! Kami akan merespons dalam 24 jam.")

        // Reset form
        this.reset()

        // Auto-redirect to WhatsApp for urgent matters
        if (contactData.subject === "complaint") {
          setTimeout(() => {
            const message = `Halo Sushi Hero, saya memiliki keluhan:
Nama: ${contactData.name}
Email: ${contactData.email}
Pesan: ${contactData.message}`

            const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`

            if (
              confirm(
                "Untuk keluhan yang memerlukan respon cepat, apakah Anda ingin menghubungi kami melalui WhatsApp?",
              )
            ) {
              window.open(whatsappUrl, "_blank")
            }
          }, 2000)
        }
      }
    })
  }

  // FAQ accordion functionality
  const faqItems = document.querySelectorAll(".faq-item")
  faqItems.forEach((item) => {
    const question = item.querySelector("h3")
    const answer = item.querySelector("p")

    // Initially hide answers except first one
    if (item !== faqItems[0]) {
      answer.style.display = "none"
      question.style.cursor = "pointer"
      question.innerHTML +=
        ' <i class="fas fa-chevron-down" style="float: right; transition: transform 0.3s ease;"></i>'
    } else {
      question.innerHTML += ' <i class="fas fa-chevron-up" style="float: right; transition: transform 0.3s ease;"></i>'
    }

    question.addEventListener("click", function () {
      const icon = this.querySelector("i")
      const isOpen = answer.style.display !== "none"

      // Close all other items
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          const otherAnswer = otherItem.querySelector("p")
          const otherIcon = otherItem.querySelector("i")
          otherAnswer.style.display = "none"
          otherIcon.classList.remove("fa-chevron-up")
          otherIcon.classList.add("fa-chevron-down")
        }
      })

      // Toggle current item
      if (isOpen) {
        answer.style.display = "none"
        icon.classList.remove("fa-chevron-up")
        icon.classList.add("fa-chevron-down")
      } else {
        answer.style.display = "block"
        icon.classList.remove("fa-chevron-down")
        icon.classList.add("fa-chevron-up")
      }
    })
  })

  // Contact info animation
  const contactCards = document.querySelectorAll(".card")
  contactCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`
    card.style.animation = "fadeInUp 0.6s ease forwards"
  })

  // Add CSS for contact animations
  const style = document.createElement("style")
  style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `
  document.head.appendChild(style)
})
