const BASE_URL="https://strapi.kitek-pg.ru"
const API_URL=`${BASE_URL}/api/dogs-sns?populate=*`
const API_TOKEN=
    "1a308731b11d5ca2a1047429a20985479de7f271c75b4e9f0ca8992430fb66d72d793d260b64af14b2fb6698822d98638d331ba834674df4538fb31075ad8a5449e3c322360911faffedb0b386d6de2ad449a524cb2732d831529621e6ed73dacb5dc77778e7ef0e1f80f44e752626b41d6baf8451a1c374aeb4d1dfacc8c3cd"

const statusEl = document.querySelector("#status")
const cardsEl = document.querySelector("#cards")

function createCard(item) {
    const { breed, ownerEmail, isFriendly, age, photo, birthDate } = item

    const imageUrl = photo
        ? `${BASE_URL}${photo.url}`
        : 'https://via.placeholder.com/300x200?text=No+image'
    
    const formattedDate = birthDate
        ? new Date(birthDate).toLocaleDateString('ru-RU')
        : 'Дата не указана'

    return `
        <article class="card">
            <img class="card__image" src="${imageUrl}"/>
            <div class="card__body">
                <h2 class="card__title">${breed}</h2>
                <p class="card__text">Владелец: ${ownerEmail}<br>День рождения: ${formattedDate}
                <div class="card__footer">
                    <span class="card__price">Возраст: ${age}</span>
                    <span class="badge ${isFriendly ? 'badge--yes' : 'badge--no'}">
                        ${isFriendly ? 'Дружелюбная' : 'Не дружелюбная'}
                </div>
            </div>
        </article>
    `
}

async function loadDogs() {
    try {
        statusEl.textContent = 'Загрузка...'
        const res = await fetch(API_URL, {
            headers: {
                Authorization: `Bearer ${API_TOKEN}`
            }
        })

        if (!res.ok) {
            throw new Error(`Ошибка запроса: ${res.status}`)
        }

        const data = await res.json()
        console.log(data)

        cardsEl.innerHTML = data.data.map(createCard).join('')
        statusEl.textContent = ""
    } catch (error) {
        console.error(error) 
        statusEl.textContent = `Не удалось загрузить данные: ${error.message}`
        statusEl.classList.add('status--error')     
    }

}

loadDogs()