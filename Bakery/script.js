const breadButton = document.getElementById('bread-favorite');
const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
const form = document.getElementById('contact-form');

if (form) {
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        const name = document.getElementById('full-name');
        const email = document.getElementById('email');
        const nameError = document.getElementById('name-error');
        const emailError = document.getElementById('email-error');
        nameError.textContent = name.value.trim().length < 2
            ? 'Please enter your full name.' : '';
        emailError.textContent = !email.validity.valid
            ? 'Please enter a valid email address.' : '';
        if (nameError.textContent || emailError.textContent) return;
        if (form.reportValidity()) {
            alert('Your form is valid! This is a demonstration only.');
        }
    });
}

if (breadButton) {
    if (favorites.includes('bread')) {
        breadButton.textContent = 'Bread added to favorites!';
    }
    breadButton.addEventListener('click', function () {
        localStorage.setItem('favorites', JSON.stringify(['bread']));
        breadButton.textContent = 'Bread added to favorites!';
    });
}
