const modal = document.getElementById("foodModal");

const detailImage = document.getElementById("detailImage");
const detailName = document.getElementById("detailName");
const detailDescription = document.getElementById("detailDescription");
const detailPrice = document.getElementById("detailPrice");

const closeModal = document.getElementById("closeModal");

// Click food card
document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("click", function(e) {

        const box = e.target.closest(".box");

        if (!box) return;

        const image = box.querySelector("img");
        const name = box.querySelector("h4");
        const description = box.querySelector(".details p");
        const price = box.querySelector(".price");

        // Display food information
        detailImage.src = image.src;
        detailName.textContent = name.textContent;
        detailDescription.textContent = description.textContent;
        detailPrice.textContent = price.textContent;

        // Show modal
        modal.style.display = "flex";
    });

});

// Close button
closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

// Click outside modal
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});