const API_KLUC = '25db1246bc6d25dda541adc5f7c4a729'

document.getElementById('hladatBtn')!.addEventListener('click', async () => {
    const mesto = (document.getElementById('mesto') as HTMLInputElement).value
    if (!mesto) return

    const vysledok = document.getElementById('vysledok')!
    vysledok.textContent = 'Načítavam...'

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${mesto}&appid=${API_KLUC}&units=metric&lang=sk`
        )

        if (!response.ok) throw new Error('Mesto nenájdené')

        const data = await response.json()

        vysledok.innerHTML = `
            <p>📍 ${data.name}</p>
            <p>🌡 Teplota: ${data.main.temp}°C</p>
            <p>🤔 Pocitová teplota: ${data.main.feels_like}°C</p>
            <p>💧 Vlhkosť: ${data.main.humidity}%</p>
            <p>🌬 Vietor: ${data.wind.speed} m/s</p>
            <p>☁️ Počasie: ${data.weather[0].description}</p>
        `
    } catch (e) {
        vysledok.textContent = 'Mesto nenájdené!'
    }
})