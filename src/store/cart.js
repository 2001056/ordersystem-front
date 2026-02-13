import { defineStore } from "pinia";


export const cartStore = defineStore('cart',{

    state: () => ({
        totalQuantity: 0
    }),
    actions: {
        addCart(product) {
            this.totalQuantity+= product.productCount;
        }
    },
    getters: {
        getTotalQuantity: state => state.totalQuantity
    }
})