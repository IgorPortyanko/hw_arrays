
export class Product {

    constructor (id, name, price, number, unit, isBought) {
        this.id = id
        this.name = name
        this.price = price
        this.number = number
        this.unit = unit
        this.isBought = isBought
    }

    render(block) {
        let product =  `
            <li id="${this.id}" class="item">
                <input class="item__check" type="checkbox" ${this.isBought ? 'checked' : ''}>
                <p class="item__name">${this.name}</p>
                <p class="item__number">${this.number}${this.unit}</p>
                <p class="item__price">${this.price}грн</p>
                <i class="fa-solid fa-trash item__del" data-action="delete"></i>
            </li>
        `
        block.insertAdjacentHTML('beforeend', product)
    }
}