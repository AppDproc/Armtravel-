
// Ամրագրման ձևի մշակում
document.addEventListener("DOMContentLoaded", function () {

    const bookingForm = document.querySelector(".modal-box form");

    if (bookingForm) {
        bookingForm.addEventListener("submit", function (event) {
            const name = bookingForm.querySelector('[name="Անուն"]').value;
            const phone = bookingForm.querySelector('[name="Հեռախոս"]').value;

            if (!name.trim() || !phone.trim()) {
                event.preventDefault();
                alert("Խնդրում ենք լրացնել բոլոր տվյալները։");
            }
        });
    }

    // Տուրերի կոճակներ
    document.querySelectorAll(".card .btn").forEach(button => {
        button.addEventListener("click", function () {
            console.log("ArmTravel Luxury");
        });
    });

    // Ողջույն
    console.log("Բարի գալուստ ArmTravel Luxury!");
});
