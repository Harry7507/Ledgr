const navBtn = document.getElementById('nav-btn');
const navbar = document.getElementById('navbar');
const settBtn = document.getElementById('sett-btn');
const settPanel = document.getElementById('sett-panel');
const overlay = document.getElementById('overlay');
const toggleBtn = document.getElementById('toggle-btn');
const toggleRound = document.getElementById('toggle-round');
const isPressed = toggleBtn.getAttribute('aria-pressed') === 'true';
const currTheme = String(localStorage.getItem('theme'));
const addBtn = document.getElementById('add-button');
const mainForm = document.getElementById('main-form');
const logBtn = document.getElementById('log-btn');
const amtInput = document.getElementById('amount');
const category = document.getElementById('category');
const dateInput = document.getElementById('date');
const toast = document.getElementById('toast');
const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, '0');
const day = String(today.getDate()).padStart(2, '0');

dateInput.max = `${year}-${month}-${day}`;
dateInput.value = `${year}-${month}-${day}`;

function changeTheme() {
    toggleRound.classList.toggle('clicked');
    toggleBtn.setAttribute('aria-pressed', String(!isPressed));
    document.documentElement.classList.toggle("light-mode");
}

function toggleForm() {
    addBtn.classList.toggle('is-clicked');
    mainForm.classList.toggle('appears');
    const isExpanded = addBtn.getAttribute('aria-expanded') === 'true';
    addBtn.setAttribute('aria-expanded', String(!isExpanded));
}

navBtn.addEventListener('click', function() {
    navbar.classList.add('open');
    overlay.classList.add('show');
    navBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = "hidden";
    document.getElementsByClassName('nav-link')[0].focus();
});

settBtn.addEventListener('click', function() {
    settPanel.classList.add('opens');
    overlay.classList.add('show');
    settPanel.setAttribute('aria-hidden', 'false');
    settBtn.setAttribute('aria-expanded', 'true');
});

overlay.addEventListener('click', function () {
    overlay.classList.remove('show');
    navbar.classList.remove('open');
    settPanel.classList.remove('opens');
    navBtn.setAttribute('aria-expanded', 'false');
    settPanel.setAttribute('aria-hidden', 'true');
    settBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = "visible";
});

if (currTheme === 'light') {changeTheme();}

toggleBtn.addEventListener("click", function() {
    changeTheme();
    localStorage.setItem('theme', String(localStorage.getItem('theme')) === 'light' ? 'dark' : 'light');
});

addBtn.addEventListener('click', function() {
    toggleForm();
});

logBtn.addEventListener('click', function(event) {
    if (amtInput.value.trim() != "" && category.value.trim() != "" && dateInput.value.trim() != "") {
        event.preventDefault();
        const transaction = {
            id: Date.now(),
            amount: amtInput.value,
            category: category.value.trim(),
            date: dateInput.value
        };
        const list = JSON.parse(localStorage.getItem('transactions')) || [];
        list.push(transaction);
        localStorage.setItem('transactions', JSON.stringify(list));
        mainForm.reset();
        dateInput.value = `${year}-${month}-${day}`;
        addBtn.classList.remove('is-clicked');
        mainForm.classList.remove('appears');
        setTimeout(() => {
            addBtn.classList.add('info-saved');
            toast.classList.add('appear');
            toast.focus();
        }, 800);
        setTimeout(() => {
            addBtn.classList.remove('info-saved');
        }, 2500);
        setTimeout(() => {
            toast.classList.remove('appear');
            addBtn.focus();
        }, 3000);
        addBtn.setAttribute('aria-expanded', 'false');
    }
})
