function showAppointment(event, id) {
    event.stopPropagation();
    document.querySelectorAll(".appointment").forEach(app => {
        if (app.id !== id) {
            app.style.display = "none";
        }
    });
    document.getElementById(id).style.display = "block";
}

function confirmAppointment(doctorName, dateId, timeId) {
    let date = document.getElementById(dateId).value;
    let time = document.getElementById(timeId).value;
    if (date === "" || time === "") {
        showPopup("Please select both date and time before confirming the appointment.");
        return;
    }
    showPopup(`Your appointment with ${doctorName} has been confirmed on ${date} at ${time}.`);
}

function showPopup(message) {
    let popup = document.getElementById("popup");
    let popupMessage = document.getElementById("popup-message");
    popupMessage.innerText = message;
    popup.style.display = "block";
}

function closePopup() {
    let popup = document.getElementById("popup");
    popup.style.display = "none";
}

document.addEventListener("DOMContentLoaded", function() {
    let today = new Date().toISOString().split('T')[0];
    document.querySelectorAll("input[type='date']").forEach(input => input.setAttribute("min", today));
});

document.addEventListener("click", function(event) {
    document.querySelectorAll(".appointment").forEach(app => {
        if (!app.contains(event.target) && !event.target.classList.contains("doctor")) {
            app.style.display = "none";
        }
    });
});



// //shi h
// function showAppointment(event, id) {
//     event.preventDefault();  // Prevent default button behavior
//     let appointmentDiv = document.getElementById(id);
    
//     if (appointmentDiv.style.display === "none" || appointmentDiv.style.display === "") {
//         appointmentDiv.style.display = "block";
//     } else {
//         appointmentDiv.style.display = "none";
//     }
// }

// function confirmAppointment(doctorName, dateId, timeId) {
//     let date = document.getElementById(dateId)?.value;
//     let time = document.getElementById(timeId)?.value;

//     console.log("Doctor:", doctorName);
//     console.log("Date:", date);
//     console.log("Time:", time);

//     if (!date || !time) {
//         showPopup("Please select both date and time.");
//         return;
//     }

//     let doctorIdMap = {
//         "Dr. Amit Sharma": 1, "Dr. Neha Verma": 2, "Dr. Rajesh Kumar": 3,
//         "Dr. Priya Singh": 4, "Dr. Rohan Mehta": 5
//     };
    
//     let doctorId = doctorIdMap[doctorName];
    
//     let appointmentData = {
//         doctor_id: doctorId,
//         patient_name: "Sample Patient", // Replace with actual patient name
//         appointment_date: date,
//         appointment_time: time
//     };

//     fetch("http://localhost:5002/book-appointment", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(appointmentData)
//     })
//     .then(response => response.json())
//     .then(data => {
//         console.log("Response:", data);
//         showPopup(data.message);
//     })
//     .catch(error => {
//         console.error("Error:", error);
//         showPopup("Failed to book appointment.");
//     });
// }
