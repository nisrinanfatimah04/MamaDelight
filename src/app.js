document.addEventListener('alpine:init', () => {
    Alpine.data('menu', () => ({
        items: [
            { id: 1, name: 'Vanilla Dream Pudding', img: 'pudding.jpg', price: 25000 },
            { id: 2, name: 'Choco Bliss Cake', img: 'cake_satu.jpg', price: 50000 },
            { id: 3, name: 'Parisian Delight Croissant', img: 'roti_bulat.jpg', price: 28000 },
            { id: 4, name: 'Choco Melt Delight', img: 'kueh.jpg', price: 18000 },
            { id: 5, name: 'Berry & Cream Dream', img: 'kueh_ultah.jpg', price: 120000 },
            { id: 6, name: 'Frosted Berry Pudding', img: 'puddingblueberry.jpg', price: 32000 },
            { id: 7, name: 'Tropical Delight Pizza', img: 'pizza.jpg', price: 32000 },
            { id: 8, name: 'Lemon Bliss Cake', img: 'cake_yellow.jpg', price: 300000 },
            { id: 9, name: 'White Bliss Pudding', img: 'pudding_lagi.jpeg', price: 30000 },
        ]
    }));

    Alpine.store('cart', {
        items: [],
        total: 0,
        quantity: 0,
        add(newItem) {
            //cek barang yg sama di cart
            const cartItem = this.items.find((item) => item.id === newItem.id);

            //jika cart masih kosong
            if (!cartItem) {
                this.items.push({ ...newItem, quantity: 1, total: newItem.price});
                this.quantity++;
                this.total += newItem.price;
            } else {
                //jika barang ada, apakah beda atau sama di cart
                this.items = this.items.map((item) => {
                    //jika barang beda
                    if (item.id !== newItem.id) {
                        return item;
                    } else {
                        //jika barang sudah ada, tambah quantity dan totalnya
                        item.quantity++;
                        item.total = item.price * item.quantity;
                        this.quantity++;
                        this.total += item.price;
                        return item;
                    }
                });
            }
        },
        remove(id) {
            //ambil item untuk diremove
            const cartItem = this.items.find((item) => item.id === id);

            //jika item lebih dari 1
            if(cartItem.quantity > 1) {
                //cari satu persatu
                this.items = this.items.map((item) => {
                    //jika tidak diklik skip aja
                    if (item.id !== id) {
                        return item;
                    } else {
                        item.quantity--;
                        item.total = item.price *  item.quantity;
                        this.quantity--;
                        this.total -= item.price;
                        return item;
                    }
                })
            } else if (cartItem.quantity === 1) {
                //jika barang sisa 1 
                this.items = this.items.filter((item) => item.id !== id);
                this.quantity--;
                this.total -= cartItem.price;
            }
        }
    });    
});

//Ubah ke rupiah
const rupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);
};