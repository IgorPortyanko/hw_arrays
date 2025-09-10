import { Product } from './Product.js'

const newBtn = document.querySelector('.new-btn')
const addProduct = document.querySelector('.add')

const inputName = document.querySelector('.add-name')
const inputPrice = document.querySelector('.add-price')
const inputNumber = document.querySelector('.add-num')
const inputUnit = document.querySelector('.add-units')
const addBtn = document.querySelector('.add-btn')
const closeBtn = document.querySelector('.close-btn')

const shoppingList = document.querySelector('.shopping__list')

const allResult = document.querySelector('.all-result')
const buyResult = document.querySelector('.buy-result')

let arrProduct = fromLocalStorage()
sortList()
renderList()
count()

newBtn.addEventListener('click', () => {
    addProduct.classList.remove('none')
})

closeBtn.addEventListener('click', () => {
    addProduct.classList.add('none')
})

addBtn.addEventListener('click', () => {
    const id = Date.now()
    let name = inputName.value
    let price = +inputPrice.value
    let number = +inputNumber.value
    const unit = inputUnit.value

    if (!name.trim()) name = 'Невідомий продукт'
    if (!price) price = '1'
    if (!number) number = '1'

    let product = new Product(id, name, price, number, unit, false)
    arrProduct.push(product)
    shoppingList.innerHTML = ''
    sortList()
    renderList()
    count()
    addToLocalStorage()
    clearForm()
})

shoppingList.addEventListener('click', deleteProduct)
shoppingList.addEventListener('change', productIsBought)

function renderList() {
    arrProduct.forEach(el => el.render(shoppingList))
}

function sortList() {
    arrProduct.sort((a, b) => a.isBought - b.isBought)
}

function clearForm() {
    inputName.value = ''
    inputPrice.value = ''
    inputNumber.value = ''
}

function deleteProduct(event) {
    let parent = ''
    if (event.target.dataset.action === 'delete') {
        parent = event.target.closest('li')
        parent.remove()
        arrProduct = arrProduct.filter(el => el.id !== +parent.id);
        addToLocalStorage()
        count()
    }
}

function addToLocalStorage() {
    localStorage.setItem('products', JSON.stringify(arrProduct))
}

function fromLocalStorage() {
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    return products.map(el => new Product(el.id, el.name, el.price, el.number, el.unit, el.isBought));
}

function productIsBought(event) {
    const parent = event.target.closest('li')
    const product = arrProduct.find(el => el.id === +parent.id)

    product.isBought = !product.isBought

    addToLocalStorage()
    shoppingList.innerHTML = ''
    sortList()
    renderList()
    count()
}

function count() {
    let all = 0
    let buy = 0
    arrProduct.forEach(el => {
        all += +el.price * el.number
        if(el.isBought) {
            buy += +el.price * el.number
        }
    })

    allResult.textContent = `Сума ${all}грн`
    buyResult.textContent = `Потрачено ${buy}грн`
}