// Loyalty page functionality
document.addEventListener("DOMContentLoaded", () => {
  const loyaltyForm = document.getElementById("loyaltyForm")

  // Declare validateForm function
  function validateForm(form) {
    // Basic form validation logic
    const name = form.name.value.trim()
    const email = form.email.value.trim()

    if (name === "" || email === "") {
      alert("Harap isi semua field!")
      return false
    }

    return true
  }

  if (loyaltyForm) {
    loyaltyForm.addEventListener("submit", function (e) {
      e.preventDefault()

      if (validateForm(this)) {
        // Simulate form submission
        const formData = new FormData(this)
        const memberData = {}

        for (const [key, value] of formData.entries()) {
          memberData[key] = value
        }

        console.log("Loyalty Member Data:", memberData)

        // Show success message
        function showSuccessMessage(message) {
          alert(message)
        }

        showSuccessMessage(
          "Selamat! Anda berhasil bergabung dengan program loyalitas. Welcome bonus 50 poin telah ditambahkan ke akun Anda!",
        )

        // Reset form
        this.reset()

        // Simulate member card generation
        setTimeout(() => {
          generateMemberCard(memberData)
        }, 1500)
      }
    })
  }

  // Generate virtual member card
  function generateMemberCard(memberData) {
    const cardModal = document.createElement("div")
    cardModal.innerHTML = `
            <div style="
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0,0,0,0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 1002;
            ">
                <div style="
                    background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
                    color: white;
                    padding: 2rem;
                    border-radius: 20px;
                    text-align: center;
                    max-width: 400px;
                    width: 90%;
                    position: relative;
                ">
                    <button onclick="this.parentElement.parentElement.remove()" style="
                        position: absolute;
                        top: 10px;
                        right: 15px;
                        background: none;
                        border: none;
                        color: white;
                        font-size: 1.5rem;
                        cursor: pointer;
                    ">&times;</button>
                    
                    <h2 style="margin-bottom: 1rem;">🎉 Selamat Datang!</h2>
                    <div style="
                        background: rgba(255,255,255,0.1);
                        padding: 1.5rem;
                        border-radius: 15px;
                        margin: 1rem 0;
                        backdrop-filter: blur(10px);
                    ">
                        <h3>Sushi Hero Member Card</h3>
                        <p style="font-size: 1.1rem; margin: 0.5rem 0;"><strong>${memberData.name || "Member"}</strong></p>
                        <p>Member ID: SH${Date.now().toString().slice(-6)}</p>
                        <p>Level: Silver Member</p>
                        <p>Poin: 50 (Welcome Bonus)</p>
                    </div>
                    <p style="font-size: 0.9rem; opacity: 0.9;">
                        Tunjukkan kartu ini saat berkunjung untuk mendapatkan benefit member!
                    </p>
                </div>
            </div>
        `

    document.body.appendChild(cardModal)
  }

  // Animate point counters
  function animateCounter(element, target) {
    let current = 0
    const increment = target / 50
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        current = target
        clearInterval(timer)
      }
      element.textContent = Math.floor(current)
    }, 20)
  }

  // Animate counters when they come into view
  const pointElements = document.querySelectorAll(".price")
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.target.textContent.includes("Poin")) {
        const pointValue = Number.parseInt(entry.target.textContent.match(/\d+/)[0])
        entry.target.textContent = "0 Poin"
        animateCounter(entry.target, pointValue)
        observer.unobserve(entry.target)
      }
    })
  })

  pointElements.forEach((el) => {
    if (el.textContent.includes("Poin")) {
      observer.observe(el)
    }
  })
})
