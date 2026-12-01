const blocks = document.querySelectorAll(".info-block");

function GetUser() {
    fetch('https://randomuser.me/api/?results=5')
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then((data) => {
            data.results.forEach((user, index) => {
                const block = blocks[index];
                const paragraphs = block.querySelectorAll("p");

                block.querySelector("img").src = user.picture.large;
                paragraphs[0].textContent = `Name: ${user.name.first} ${user.name.last}`;
                paragraphs[1].textContent = `Country: ${user.location.country}`;
                paragraphs[2].textContent = `Postcode: ${user.location.postcode}`;
                paragraphs[3].textContent = `Phone: ${user.phone}`;
            });
        })
        .catch((error) => {
            console.error("Помилка отримання даних:", error);
        });
}