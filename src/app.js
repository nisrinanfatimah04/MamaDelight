document.addEventListener('alpine:init', () => {
    Alpine.data('products', () => ({
        items: [
            { id: 1, name: 'Vanilla Dream Pudding', img: 'pudding.jpg', price: 25000 },
            { id: 2, name: 'Choco Bliss Cake', img: 'cake_satu.jpg', price: 50000 },
            { id: 3, name: 'Parisian Delight Croissant', img: 'roti_bulat.jpg', price: 28000 },
            { id: 3, name: 'Choco Melt Delight', img: 'kueh.jpg', price: 18000 },
            { id: 3, name: 'Berry & Cream Dream', img: 'kueh_ultah.jpg', price: 120000 },
            { id: 3, name: 'Parisian Delight Croissant', img: 'roti_bulat.jpg', price: 28000 },
        ]
    }));
});