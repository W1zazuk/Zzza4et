const equipment = [
    {
        name: "Наггенсы",
        code: "F-21",
        category: "Жареное",
        available: true,
        description: "6 жареных кусочков сочной курицы в панировке."
    },
    {
        name: "Куриные ребрышки",
        code: "F-22",
        category: "Жареное",
        available: false,
        description: "Невиданной сочности мясо прямо на кости."
    },
    {
        name: "Петушок на палочке",
        code: "S-34",
        category: "Сладкое",
        available: false,
        description: "Для самых маленьких любителей курицы."
    },
    {
        name: "Несушка",
        code: "A-56",
        category: "Живое",
        available: true,
        description: "Источник яичницы и курятины сразу у вас во дворе."
    },
    {
        name: "Петушок НЕ на палочке",
        code: "A-57",
        category: "Живое",
        available: true,
        description: "Нужен любой птичке, чтоб сносить яички (посторонним тоже). + Функция будильника."
    }
];

const categoryFilter = document.getElementById('categoryFilter');
const availableOnly = document.getElementById('availableOnly');
const catalogEl = document.getElementById('catalog');
const showNamesBtn = document.getElementById('showNames');
const namesOutput = document.getElementById('namesOutput');
const codeInput = document.getElementById('codeInput');
const searchBtn = document.getElementById('searchButt');
const searchResult = document.getElementById('searchResult');

function fillCategories() {
    const categories = [...new Set(equipment.map(item => item.category))];
    categories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        categoryFilter.appendChild(option);
    });
}

function getFilteredItems() {
    const category = categoryFilter.value;
    const onlyAvailable = availableOnly.checked;

    return equipment.filter(item => {
        const matchesCategory = category === 'all' || item.category === category;
        const matchesAvailable = !onlyAvailable || item.available;
        return matchesCategory && matchesAvailable;
    });
}

function renderCatalog() {
    const items = getFilteredItems();
    catalogEl.innerHTML = '';

    if (items.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'empty';
        empty.textContent = 'Оборудование не найдено';
        catalogEl.appendChild(empty);
        return;
    }

    items.forEach(item => {
        const row = document.createElement('div');
        row.className = 'row';

        const name = document.createElement('div');
        name.className = 'name';
        name.textContent = item.name;

        const code = document.createElement('div');
        code.textContent = item.code;

        const category = document.createElement('div');
        category.textContent = item.category;

        const status = document.createElement('div');
        status.textContent = item.available ? 'В наличии' : 'Выдано';
        status.className = item.available ? 'status-in' : 'status-out';

        row.append(name, code, category, status);
        catalogEl.appendChild(row);
    });
}

function showNames() {
    const items = getFilteredItems();

    if (items.length === 0) {
        namesOutput.textContent = 'Оборудование не найдено';
        return;
    }

    const names = items.map(item => item.name);
    namesOutput.textContent = names.join(', ');
}

function searchByCode() {
    const query = codeInput.value.trim().toLowerCase();
    searchResult.style.display = 'block';
    searchResult.classList.remove('emptyResult');
    searchResult.innerHTML = '';

    const found = equipment.find(item => item.code.toLowerCase() === query);

    if (!found) {
        searchResult.classList.add('emptyResult');
        searchResult.textContent = 'Предмет с таким кодом не найден';
        return;
    }

    const resultName = document.createElement('div');
    resultName.className = 'resultName';
    resultName.textContent = found.name;

    const resultDesc = document.createElement('div');
    resultDesc.textContent = found.description;

    searchResult.append(resultName, resultDesc);
}

categoryFilter.addEventListener('change', renderCatalog);
availableOnly.addEventListener('change', renderCatalog);
showNamesBtn.addEventListener('click', showNames);
searchBtn.addEventListener('click', searchByCode);
codeInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') searchByCode();
});

fillCategories();
renderCatalog();