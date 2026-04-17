const phone = document.getElementById("phone")
const colorName = document.getElementById("colorName")
const swatches = document.querySelectorAll(".swatch")
const screenGlow = document.getElementById("screenGlow")

swatches.forEach((swatch) => {
    swatch.addEventListener("click", () => {
        swatches.forEach((s) => {
            s.classList.remove("active")
        })
        swatch.classList.add("active")
        colorName.textContent = swatch.dataset.nome 
        phone.style.background = swatch.dataset.cor 
        screenGlow.style.background = swatch.dataset.glow
    })
})