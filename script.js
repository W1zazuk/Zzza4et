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
        available: true,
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
]

const categoryFilter = document.getElementById('categoryFilter')
const availibleOnly = document.getElementById('availableOnly')