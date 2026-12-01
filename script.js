const openModalButton = document.querySelector(".streetwear_container--info--buttons--view");
const modalOverlay = document.getElementById("modalOverlay");
const closeModalButton = document.getElementById("closeModal");
const copyCodeButton = document.getElementById("copyCode");
const promoCode = document.getElementById("promoCode");

function openModal() {
    modalOverlay.classList.add("active");
    closeModalButton.focus();
}

function closeModal() {
    modalOverlay.classList.remove("active");
    openModalButton.focus();
}

openModalButton.addEventListener("click", openModal);
closeModalButton.addEventListener("click", closeModal);

modalOverlay.addEventListener("click", (event) => {
    if (event.target === modalOverlay) {
        closeModal();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modalOverlay.classList.contains("active")) {
        closeModal();
    }
});

copyCodeButton.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(promoCode.textContent.trim());
        copyCodeButton.textContent = "Copied!";
    } catch (error) {
        window.alert("Could not copy the code. Please copy it manually: " + promoCode.textContent.trim());
    }
});