// Menu page functionality
document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".menu-filter")
  const menuCategories = document.querySelectorAll(".menu-category")

  // Menu filtering
  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const category = this.getAttribute("data-category")

      // Update active button
      filterButtons.forEach((btn) => {
        btn.classList.remove("active")
        btn.style.background = "var(--text-secondary)"
      })
      this.classList.add("active")
      this.style.background = "var(--accent-color)"

      // Show/hide categories
      menuCategories.forEach((categoryEl) => {
        if (category === "all" || categoryEl.getAttribute("data-category") === category) {
          categoryEl.style.display = "block"
          // Animate items
          const items = categoryEl.querySelectorAll(".menu-item")
          items.forEach((item, index) => {
            setTimeout(() => {
              item.style.opacity = "1"
              item.style.transform = "translateY(0)"
            }, index * 100)
          })
        } else {
          categoryEl.style.display = "none"
        }
      })
    })
  })

  // Initialize - show all categories
  if (filterButtons.length > 0) {
    filterButtons[0].click()
  }

  // Menu item hover effects
  document.querySelectorAll(".menu-item").forEach((item) => {
    item.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px) scale(1.02)"
    })

    item.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)"
    })
  })
})
