
function showServiceAlert(service) {
    Swal.fire({
        title: service,
        text: "Explore our " + service + " service at Sahulat.",
        icon: "info",
        confirmButtonText: "Okay",
        confirmButtonColor: "#1E7A3E"
    });
}

function showProviderAlert(provider) {
    Swal.fire({
        title: "Book " + provider + "?",
        text: "Would you like to continue to the booking form?",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Continue",
        cancelButtonText: "Cancel",
        confirmButtonColor: "#1E7A3E"
    }).then((result) => {
        if (result.isConfirmed) {
            document.getElementById("booking").scrollIntoView({
                behavior: "smooth"
            });
        }
    });
}

function bookingAlert() {
    Swal.fire({
        title: "Booking Request Submitted!",
        text: "This is a demonstration booking. It has not been sent to a real provider.",
        icon: "success",
        confirmButtonColor: "#1E7A3E"
    });
    return false;
}

function showContactAlert() {
    Swal.fire({
        title: "Thank You!",
        text: "Thank you for your interest in Sahulat.",
        icon: "success",
        confirmButtonColor: "#1E7A3E"
    });
}

function showWelcomeAlert() {
    Swal.fire({
        title: "Welcome to Sahulat!",
        text: "Your everyday home services are just a step away.",
        icon: "success",
        confirmButtonText: "Get Started",
        confirmButtonColor: "#1E7A3E"
    });
}

window.addEventListener("load", function () {
    showWelcomeAlert();
});
