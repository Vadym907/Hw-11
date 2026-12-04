const text = document.querySelector("#text")
const timer = document.querySelector("#timer")
const btn = document.querySelector("#btn")

let textCounter = 60

const hourInterval = setInterval(() => {
    if (textCounter === 30) {
        alert("Залишилося менше половини часу")
    }

    textCounter -= 1
    text.textContent = textCounter

    if (textCounter === 0) {
        clearInterval(hourInterval)
    }
}, 60000)

let timer2 = 30000

const interval = setInterval(() => {
    timer2 -= 10
    timer.textContent = timer2 / 1000

    if (timer2 === 10000) {
        timer.style.transition = "1000ms ease rotate"
        timer.style.rotate = "360deg"
    }

    if (timer2 === 0) {
        clearInterval(interval)
        btn.disabled = false
    }
}, 1)

btn.addEventListener("click", () => {
    timer2 = 30000

    btn.disabled = true

    const interval = setInterval(() => {
        timer2 -= 10
        timer.textContent = timer2 / 1000

        if (timer2 === 10) {
            timer.style.transition = "300ms ease rotate"
            timer.style.rotate = "360deg"
        }

        if (timer2 === 0) {
            clearInterval(interval)
            btn.disabled = false
        }
    }, 1)
})
