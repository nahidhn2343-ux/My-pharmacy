
const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');

if (bar) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    });
}

if (close) {
    close.addEventListener('click', () => {
        nav.classList.remove('active');
    });
}

const updateCartTotals = () => {
    let cartRows = document.querySelectorAll('#cart tbody tr');
    let subtotal = 0;

    cartRows.forEach(row => {
        let priceElement = row.querySelector('td:nth-child(4)');
        let quantityElement = row.querySelector('td:nth-child(5) input');
        let subtotalElement = row.querySelector('td:nth-child(6)');

        if (priceElement && quantityElement && subtotalElement) {
            let price = parseFloat(priceElement.innerText.replace('$', ''));
            let quantity = parseInt(quantityElement.value);
            
            let rowTotal = price * quantity;
            subtotalElement.innerText = '$' + rowTotal.toFixed(2);
            

            subtotal += rowTotal;
        }
    });

    let cartSubtotalDisplay = document.querySelector('#subtptal table tr:nth-child(1) td:nth-child(2)');
    let grandTotalDisplay = document.querySelector('#subtptal table tr:nth-child(3) td:nth-child(2) strong');

    if (cartSubtotalDisplay) {
        cartSubtotalDisplay.innerText = '$' + subtotal.toFixed(2);
    }
    if (grandTotalDisplay) {
        grandTotalDisplay.innerText = '$' + subtotal.toFixed(2);
    }
};

document.querySelectorAll('#cart table input').forEach(input => {
    input.addEventListener('change', (event) => {
        if (event.target.value < 1) {
            event.target.value = 1;
        }
        updateCartTotals();
    });
});

document.querySelectorAll('.small-img').forEach((img, index) => {
    img.addEventListener('click', function() {
        let mainImg = document.getElementById('MainImg');
        if(mainImg) {
            mainImg.src = this.src;
        }
    });
});