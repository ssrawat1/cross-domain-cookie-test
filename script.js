const nameElement = document.querySelector('.name');
const emailElement = document.querySelector('.email');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const form = document.querySelector('form');
const userProfileContainer = document.querySelector('.user-profile');
console.log(nameElement);

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const userData = {
    name: nameInput.value,
    email: emailInput.value,
  };

  const response = await fetch('https://backend.production.com/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
    credentials: 'include',
  });

  const data = await response.json();
  console.log(data);
});

const user = await fetch('https://backend.production.com/user', {
  credentials: 'include',
});

const userInfo = await user.json();
console.log(userInfo);

if (!userInfo?.error) {
  nameElement.innerText = userInfo.name;
  emailElement.innerText = userInfo.email;
  userProfileContainer.style.display = 'block';
  form.style.display = 'none';
}
