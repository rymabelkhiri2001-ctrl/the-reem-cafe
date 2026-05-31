const compteurs = document.querySelectorAll('.compteur')

compteurs.forEach(compteur => {
    const target = parseInt(compteur.getAttribute('data-target'))
    let count = 0
    const increment = Math.ceil(target / 100)

    const timer = setInterval(() => {
        count += increment
        compteur.textContent = count

        if (count >= target) {
            compteur.textContent = target
            clearInterval(timer)
        }
    }, 20)
})
const btnTop = document.querySelector('#btn-top')

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        btnTop.style.opacity = '1'
    } else {
        btnTop.style.opacity = '0'
    }
})

btnTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    })
})