/*global document, parseInt */

document.addEventListener('DOMContentLoaded', function () {
    'use strict';

    const productSelect = document.getElementById('product');
    const quantityInput = document.getElementById('quantity');
    const calculateButton = document.getElementById('calculate');
    const resultElement = document.getElementById('result');
    const errorElement = document.getElementById('error');

    const quantityPattern = /^[1-9][0-9]*$/;

    function calculateOrder() {
        const quantityText = quantityInput.value;
        const price = parseInt(productSelect.value, 10);

        errorElement.textContent = '';
        resultElement.textContent = '';

        if (!quantityPattern.test(quantityText)) {
            errorElement.textContent =
                'Ошибка: введите целое положительное число без лишних символов.';
            return;
        }

        const quantity = parseInt(quantityText, 10);
        const total = price * quantity;

        resultElement.textContent =
            'Стоимость заказа: ' + total + ' руб.';
    }

    calculateButton.addEventListener('click', calculateOrder);
});