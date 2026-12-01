form = document.querySelector("form");

const fields = [
    {el:document.getElementById("name"),regex: /^[А-ЯІЇЄҐ][а-яіїєґ]+\s[А-ЯІЇЄҐ]\.[А-ЯІЇЄҐ]\.$/},
    {el:document.getElementById("group"),regex: /^[А-ЯІЇЄҐ]{2}-\d{2}$/},
    {el:document.getElementById("tel"),regex: /^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/},
    {el:document.getElementById("faculty"),regex: /^[А-ЯІЇЄҐ]{4}$/},
    {el:document.getElementById("address"),regex: /^[а-яіїєґ]\.\s[А-ЯІЇЄҐ][а-яіїєґ]+$/}
];

form.addEventListener("submit", (e) => {
    e.preventDefault();
    let isAllValid = true;

    fields.forEach((field) => {
        const isValid = field.regex.test(field.el.value);

        if (!isValid) {
            field.el.classList.add("error");
            isAllValid = false;
        } else {
            field.el.classList.remove("error");
        }
    });

    if (isAllValid) {
        const data = new FormData(form);

        for (const [key, value] of data) {
            document.getElementById(`out-${key}`).textContent = value;
        }

        form.reset();
    }
});

const variant = 8;
const colorPicker = document.getElementById("color-picker");
const grid = document.getElementById("grid");

function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

let number = 1;

for (let row = 0; row < 6; row++) {
    const tr = document.createElement("tr");

    for (let col = 0; col < 6; col++) {
        const td = document.createElement("td");
        td.textContent = number;

        if (number === variant) {
            td.addEventListener("mouseenter", () => {
                td.style.backgroundColor = getRandomColor();
            });

            td.addEventListener("click", () => {
                td.style.backgroundColor = colorPicker.value;
            });

            td.addEventListener("dblclick", () => {
                for (let c = col; c < 6; c += 2) {
                    for (let r = 0; r < 6; r++) {
                        grid.rows[r].cells[c].style.backgroundColor = colorPicker.value;
                    }
                }
            });
        }

        tr.appendChild(td);
        number++;
    }

    grid.appendChild(tr);
}
