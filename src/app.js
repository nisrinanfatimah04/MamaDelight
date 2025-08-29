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
});