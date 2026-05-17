//Modal Items
const modal = document.getElementById('form-modal');
const openBtn1 = document.querySelector('.quote-btn1');
const openBtn2 = document.querySelector('.quote-btn2');
const openBtn3 = document.querySelector('.quote-btn3');
const footerQuoteBtn = document.querySelector('.footer-quote-btn');
const closeBtn = document.querySelector('.close-btn');
const cbx1 = document.querySelector('#checkbox1');

//Click Events
function openModal() {
	modal.style.display = 'block';
}

function closeModal() {
	modal.style.display = 'none';

	if (cbx1) {
		cbx1.checked = false;
	}
}

if (openBtn1) {
	openBtn1.addEventListener('click', openModal);
}

if (openBtn2) {
	openBtn2.addEventListener('click', openModal);
}

if (openBtn3) {
	openBtn3.addEventListener('click', openModal);
}

if (footerQuoteBtn) {
	footerQuoteBtn.addEventListener('click', openModal);
}

if (closeBtn) {
	closeBtn.addEventListener('click', closeModal);
}

window.addEventListener('click', (e) => {
	if (e.target === modal) {
		closeModal();
	}
});

//Form Validation
const form = document.getElementById('form');
const name = document.getElementById('name');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const fromZip = document.getElementById('fromZip');
const toZip = document.getElementById('toZip');
const bedrooms = document.getElementById('bedrooms');
const moveDate = document.getElementById('moveDate');
//const passwordConfirm = document.getElementById('password-confirm');

//Show error message
function showError(input, message) {
	const formValidation = input.parentElement;
	formValidation.className = 'form-validation error';

	const errorMessage = formValidation.querySelector('p');
	errorMessage.innerText = message;
}

//Show valid message
function showValid(input) {
	const formValidation = input.parentElement;
	formValidation.className = 'form-validation valid';
}

//Check required fields
function checkRequired(inputArr) {
	inputArr.forEach(function (input) {
		if (input.value.trim() === '') {
			showError(input, `${getFieldName(input)} is required`);
		} else {
			showValid(input);
		}
	});
}

//Check input length
function checkLength(input, min, max) {
	if (input.value.length < min) {
		showError(
			input,
			`${getFieldName(input)} must be at least ${min} characters`
		);
	} else if (input.value.length > max) {
		showError(
			input,
			`${getFieldName(input)} must be less than ${max} characters`
		);
	} else {
		showValid(input);
	}
}

//Check input length
function checkLength2(input, min, max) {
	if (input.value.length < min) {
		showError(input, `${getFieldName(input)} must be ${min} characters`);
	} else if (input.value.length > max) {
		showError(input, `${getFieldName(input)} must be ${max} characters`);
	} else {
		showValid(input);
	}
}

//Get fieldname
function getFieldName(input) {
	return input.name.charAt(0).toUpperCase() + input.name.slice(1);
}

//Event Listeners
form.addEventListener('submit', async (e) => {
	e.preventDefault();
	checkRequired([name, email, phone, fromZip, toZip, bedrooms, moveDate]);
	checkLength(name, 6, 40);
	checkLength2(phone, 10, 10);
	checkLength2(fromZip, 5, 5);
	checkLength2(toZip, 5, 5);

	//Create object for data and send as JSON
	const formData = new FormData(form);
	const data = Object.fromEntries(formData);

	const options = {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Accept: 'application/json',
		},
		body: JSON.stringify(data),
	};
	//const response = await fetch('/node', options);
	const response1 = await fetch('/emails', options);
	const text1 = response1.text();
	console.log(text1);
	const response2 = await fetch('/users', options);
	const text2 = await response2.text();
	console.log(text2);
});

/*$(function () {
	$('.modal-input-btn').on('click', function () {
		$('#form-modal').modal('hide');
	});
});*/
