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