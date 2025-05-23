// document.addEventListener("DOMContentLoaded", function () {
//     let doctorId = localStorage.getItem("doctor_id"); 

//     if (!doctorId) {
//         alert("Doctor not logged in! Redirecting to login.");
//         window.location.href = "doctor_login.html";
//         return;
//     }

//     console.log("Logged-in Doctor ID:", doctorId); 

//     fetch(`http://localhost:5002/doctor-appointments/${doctorId}`)
//         .then(response => {
//             if (!response.ok) {
//                 throw new Error("Failed to fetch appointments");
//             }
//             return response.json();
//         })
//         .then(appointments => {
//             let tbody = document.querySelector(".patient-table tbody");
//             tbody.innerHTML = ""; 

//             if (appointments.length === 0) {
//                 tbody.innerHTML = "<tr><td colspan='4'>No upcoming appointments</td></tr>";
//                 return;
//             }

//             appointments.forEach(appointment => {
//                 let row = `
//                     <tr>
//                         <td>${appointment.patient_name}</td>
//                         <td>${appointment.appointment_date}</td>
//                         <td>${appointment.appointment_time}</td>
//                         <td>${appointment.status}</td> 
//                     </tr>`;
//                 tbody.innerHTML += row;
//             });
//         })
//         .catch(error => {
//             console.error("Error fetching appointments:", error);
//             let tbody = document.querySelector(".patient-table tbody");
//             tbody.innerHTML = "<tr><td colspan='4'>Failed to load appointments</td></tr>";
//         });
// });

//teri h
// document.addEventListener("DOMContentLoaded", function () {
//     let doctorId = localStorage.getItem("doctor_id");

//     if (!doctorId) {
//         alert("Doctor not logged in! Redirecting to login.");
//         window.location.href = "doctor_login.html";
//         return;
//     }

//     console.log("Logged-in Doctor ID:", doctorId);

//     // Fetch Appointments
//     function loadAppointments() {
//         fetch(`http://localhost:5002/doctor-appointments/${doctorId}`)
//             .then(response => response.json())
//             .then(appointments => {
//                 let tbody = document.querySelector(".patient-table tbody");
//                 tbody.innerHTML = "";

//                 if (appointments.length === 0) {
//                     tbody.innerHTML = "<tr><td colspan='5'>No upcoming appointments</td></tr>";
//                     return;
//                 }

//                 appointments.forEach(appointment => {
//                     let row = `
//                         <tr data-id="${appointment.id}">
//                             <td>${appointment.patient_name}</td>
//                             <td>${appointment.appointment_date}</td>
//                             <td>${appointment.appointment_time}</td>
//                             <td class="status">${appointment.status}</td>
//                             <td>
//                                 <button class="accept-btn">✔️</button>
//                                 <button class="reject-btn">❌</button>
//                                 <button class="reschedule-btn">🔁</button>
//                             </td>
//                         </tr>`;
//                     tbody.innerHTML += row;
//                 });

//                 addEventListeners();
//             })
//             .catch(error => {
//                 console.error("Error fetching appointments:", error);
//             });
//     }

//     loadAppointments();

//     // Add Event Listeners
//     function addEventListeners() {
//         document.querySelectorAll(".accept-btn").forEach(btn => {
//             btn.addEventListener("click", () => updateAppointment(btn, "Confirmed"));
//         });

//         document.querySelectorAll(".reject-btn").forEach(btn => {
//             btn.addEventListener("click", () => updateAppointment(btn, "Cancelled"));
//         });

//         document.querySelectorAll(".reschedule-btn").forEach(btn => {
//             btn.addEventListener("click", (event) => openRescheduleModal(event.target));
//         });
//     }

//     // Update Appointment
//     function updateAppointment(btn, status) {
//         let row = btn.closest("tr");
//         let id = row.getAttribute("data-id");

//         fetch(`http://localhost:5002/update-appointment/${id}`, {
//             method: "PUT",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ status })
//         })
//         .then(() => {
//             row.querySelector(".status").textContent = status;
//         })
//         .catch(error => console.error("Error:", error));
//     }

//     // Reschedule Modal
//     const modal = document.getElementById("reschedule-modal");
//     const closeBtn = document.querySelector(".close-btn");

//     let rescheduleId;

//     function openRescheduleModal(btn) {
//         let row = btn.closest("tr");
//         rescheduleId = row.getAttribute("data-id");
//         modal.style.display = "block";
//     }

//     closeBtn.onclick = () => modal.style.display = "none";

//     document.getElementById("reschedule-form").addEventListener("submit", (event) => {
//         event.preventDefault();
//         let newDate = document.getElementById("new-date").value;
//         let newTime = document.getElementById("new-time").value;

//         fetch(`http://localhost:5002/update-appointment/${rescheduleId}`, {
//             method: "PUT",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ status: "Rescheduled", new_date: newDate, new_time: newTime })
//         })
//         .then(() => {
//             modal.style.display = "none";
//             loadAppointments();
//         });
//     });
// });

//claude.ai
// document.addEventListener("DOMContentLoaded", function () {
//     const loadingIndicator = document.querySelector(".patient-table tbody");
//     const doctorId = localStorage.getItem("doctor_id");

//     if (!doctorId) {
//         alert("Doctor not logged in! Redirecting to login.");
//         window.location.href = "doctor_login.html";
//         return;
//     }

//     console.log("Logged-in Doctor ID:", doctorId);

//     // Fetch Appointments
//     function loadAppointments() {
//         // Show loading state
//         loadingIndicator.innerHTML = "<tr><td colspan='5'>Loading appointments...</td></tr>";

//         fetch(`http://localhost:5002/doctor-appointments/${doctorId}`)
//             .then(response => {
//                 if (!response.ok) {
//                     throw new Error('Network response was not ok');
//                 }
//                 return response.json();
//             })
//             .then(appointments => {
//                 let tbody = document.querySelector(".patient-table tbody");
//                 tbody.innerHTML = "";

//                 if (appointments.length === 0) {
//                     tbody.innerHTML = "<tr><td colspan='5'>No upcoming appointments</td></tr>";
//                     return;
//                 }

//                 appointments.forEach(appointment => {
//                     let row = `
//                         <tr data-id="${appointment.id}">
//                             <td>${appointment.patient_name}</td>
//                             <td>${appointment.appointment_date}</td>
//                             <td>${appointment.appointment_time}</td>
//                             <td class="status">${appointment.status}</td>
//                             <td>
//                                 <button class="accept-btn">✔️</button>
//                                 <button class="reject-btn">❌</button>
//                                 <button class="reschedule-btn">🔁</button>
//                             </td>
//                         </tr>`;
//                     tbody.innerHTML += row;
//                 });

//                 addEventListeners();
//             })
//             .catch(error => {
//                 console.error("Error fetching appointments:", error);
//                 loadingIndicator.innerHTML = `
//                     <tr>
//                         <td colspan='5'>
//                             Failed to load appointments. 
//                             <button onclick="loadAppointments()">Retry</button>
//                         </td>
//                     </tr>
//                 `;
//             });
//     }

//     loadAppointments();

//     // Add Event Listeners
//     function addEventListeners() {
//         document.querySelectorAll(".accept-btn").forEach(btn => {
//             btn.addEventListener("click", () => updateAppointment(btn, "Confirmed"));
//         });

//         document.querySelectorAll(".reject-btn").forEach(btn => {
//             btn.addEventListener("click", () => updateAppointment(btn, "Cancelled"));
//         });

//         document.querySelectorAll(".reschedule-btn").forEach(btn => {
//             btn.addEventListener("click", (event) => openRescheduleModal(event.target));
//         });
//     }

//     // Update Appointment
//     function updateAppointment(btn, status) {
//         let row = btn.closest("tr");
//         let id = row.getAttribute("data-id");

//         fetch(`http://localhost:5002/update-appointment/${id}`, {
//             method: "PUT",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ status })
//         })
//         .then(response => {
//             if (!response.ok) {
//                 throw new Error('Failed to update appointment');
//             }
//             row.querySelector(".status").textContent = status;
//         })
//         .catch(error => {
//             console.error("Error:", error);
//             alert("Failed to update appointment status. Please try again.");
//         });
//     }

//     // Reschedule Modal
//     const modal = document.getElementById("reschedule-modal");
//     const closeBtn = document.querySelector(".close-btn");

//     let rescheduleId;

//     function openRescheduleModal(btn) {
//         let row = btn.closest("tr");
//         rescheduleId = row.getAttribute("data-id");
//         modal.style.display = "block";
//     }

//     closeBtn.onclick = () => modal.style.display = "none";

//     document.getElementById("reschedule-form").addEventListener("submit", (event) => {
//         event.preventDefault();
//         let newDate = document.getElementById("new-date").value;
//         let newTime = document.getElementById("new-time").value;

//         fetch(`http://localhost:5002/update-appointment/${rescheduleId}`, {
//             method: "PUT",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ status: "Rescheduled", new_date: newDate, new_time: newTime })
//         })
//         .then(response => {
//             if (!response.ok) {
//                 throw new Error('Failed to reschedule appointment');
//             }
//             modal.style.display = "none";
//             loadAppointments();
//         })
//         .catch(error => {
//             console.error("Error:", error);
//             alert("Failed to reschedule appointment. Please try again.");
//         });
//     });
// });


//isse sab chal gya
// document.addEventListener("DOMContentLoaded", function () {
//     // Create a notification container
//     const notificationContainer = document.createElement('div');
//     notificationContainer.id = 'notification-container';
//     notificationContainer.style.cssText = `
//         position: fixed;
//         top: 20px;
//         right: 20px;
//         z-index: 1000;
//     `;
//     document.body.appendChild(notificationContainer);

//     // Notification function
//     function showNotification(message, type = 'success') {
//         const notification = document.createElement('div');
//         notification.style.cssText = `
//             background-color: ${type === 'success' ? '#4CAF50' : '#f44336'};
//             color: white;
//             padding: 15px;
//             margin-bottom: 10px;
//             border-radius: 5px;
//             box-shadow: 0 2px 5px rgba(0,0,0,0.2);
//         `;
//         notification.textContent = message;
        
//         notificationContainer.appendChild(notification);

//         // Remove notification after 3 seconds
//         setTimeout(() => {
//             notificationContainer.removeChild(notification);
//         }, 3000);
//     }

//     const loadingIndicator = document.querySelector(".patient-table tbody");
//     const doctorId = localStorage.getItem("doctor_id");

//     if (!doctorId) {
//         alert("Doctor not logged in! Redirecting to login.");
//         window.location.href = "doctor_login.html";
//         return;
//     }

//     console.log("Logged-in Doctor ID:", doctorId);

//     // Fetch Appointments
//     function loadAppointments() {
//         // Show loading state
//         loadingIndicator.innerHTML = "<tr><td colspan='5'>Loading appointments...</td></tr>";

//         fetch(`http://localhost:5002/doctor-appointments/${doctorId}`)
//             .then(response => {
//                 if (!response.ok) {
//                     throw new Error('Network response was not ok');
//                 }
//                 return response.json();
//             })
//             .then(appointments => {
//                 let tbody = document.querySelector(".patient-table tbody");
//                 tbody.innerHTML = "";

//                 if (appointments.length === 0) {
//                     tbody.innerHTML = "<tr><td colspan='5'>No upcoming appointments</td></tr>";
//                     return;
//                 }

//                 appointments.forEach(appointment => {
//                     let row = `
//                         <tr data-id="${appointment.id}">
//                             <td>${appointment.patient_name}</td>
//                             <td>${appointment.appointment_date}</td>
//                             <td>${appointment.appointment_time}</td>
//                             <td class="status">${appointment.status}</td>
//                             <td>
//                                 <button class="accept-btn">✔️</button>
//                                 <button class="reject-btn">❌</button>
//                                 <button class="reschedule-btn">🔁</button>
//                             </td>
//                         </tr>`;
//                     tbody.innerHTML += row;
//                 });

//                 addEventListeners();
//             })
//             .catch(error => {
//                 console.error("Error fetching appointments:", error);
//                 loadingIndicator.innerHTML = `
//                     <tr>
//                         <td colspan='5'>
//                             Failed to load appointments. 
//                             <button onclick="loadAppointments()">Retry</button>
//                         </td>
//                     </tr>
//                 `;
//             });
//     }

//     loadAppointments();

//     // Add Event Listeners
//     function addEventListeners() {
//         document.querySelectorAll(".accept-btn").forEach(btn => {
//             btn.addEventListener("click", () => updateAppointment(btn, "Confirmed"));
//         });

//         document.querySelectorAll(".reject-btn").forEach(btn => {
//             btn.addEventListener("click", () => updateAppointment(btn, "Cancelled"));
//         });

//         document.querySelectorAll(".reschedule-btn").forEach(btn => {
//             btn.addEventListener("click", (event) => openRescheduleModal(event.target));
//         });
//     }

//     // Update Appointment
//     function updateAppointment(btn, status) {
//         let row = btn.closest("tr");
//         let id = row.getAttribute("data-id");
//         let patientName = row.querySelector("td:first-child").textContent;

//         fetch(`http://localhost:5002/update-appointment/${id}`, {
//             method: "PUT",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ status })
//         })
//         .then(response => {
//             if (!response.ok) {
//                 throw new Error('Failed to update appointment');
//             }
//             return response.json();
//         })
//         .then(data => {
//             row.querySelector(".status").textContent = status;
            
//             // Show notification based on status
//             if (status === "Confirmed") {
//                 showNotification(`Appointment for ${patientName} has been confirmed.`);
//             } else if (status === "Cancelled") {
//                 showNotification(`Appointment for ${patientName} has been cancelled.`, 'error');
//             }
//         })
//         .catch(error => {
//             console.error("Error:", error);
//             showNotification("Failed to update appointment status.", 'error');
//         });
//     }

//     // Reschedule Modal
//     const modal = document.getElementById("reschedule-modal");
//     const closeBtn = document.querySelector(".close-btn");

//     let rescheduleId;

//     function openRescheduleModal(btn) {
//         let row = btn.closest("tr");
//         rescheduleId = row.getAttribute("data-id");
//         modal.style.display = "block";
//     }

//     closeBtn.onclick = () => modal.style.display = "none";

   
//     // 👇 Reschedule form submit handler ko thik karo
// document.getElementById("reschedule-form").addEventListener("submit", (event) => {
//     event.preventDefault();
    
//     let newDate = document.getElementById("new-date").value;
//     let newTime = document.getElementById("new-time").value;
//     let row = document.querySelector(`tr[data-id="${rescheduleId}"]`);
//     let patientName = row.querySelector("td:first-child").textContent;

//     // ✅ Correct fetch request with new_date & new_time
//     fetch(`http://localhost:5002/update-appointment/${rescheduleId}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ 
//             status: "Rescheduled", 
//             new_date: newDate,           // ✅ Send new_date
//             new_time: newTime            // ✅ Send new_time
//         })
//     })
//     .then(response => {
//         if (!response.ok) {
//             throw new Error('Failed to reschedule appointment');
//         }
//         return response.json();
//     })
//     .then(data => {
//         modal.style.display = "none";
//         loadAppointments();
//         showNotification(`Appointment for ${patientName} has been rescheduled to ${newDate} at ${newTime}`);
//     })
//     .catch(error => {
//         console.error("Reschedule Error:", error);
//         showNotification("Failed to reschedule appointment.", 'error');
//     });
// });

//     // Logout functionality
//     document.querySelector(".logout-btn").addEventListener("click", (e) => {
//         e.preventDefault();
//         localStorage.removeItem("doctor_id");
//         window.location.href = "doctor_login.html";
//     });
// });

document.addEventListener("DOMContentLoaded", function () {
    // Create a notification container
    const notificationContainer = document.createElement('div');
    notificationContainer.id = 'notification-container';
    notificationContainer.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 1000;
    `;
    document.body.appendChild(notificationContainer);

    // Notification function
    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            background-color: ${type === 'success' ? '#4CAF50' : '#f44336'};
            color: white;
            padding: 15px;
            margin-bottom: 10px;
            border-radius: 5px;
            box-shadow: 0 2px 5px rgba(0,0,0,0.2);
            transition: opacity 0.3s ease;
        `;
        notification.textContent = message;
        
        notificationContainer.appendChild(notification);

        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => {
                notificationContainer.removeChild(notification);
            }, 300);
        }, 3000);
    }

    const loadingIndicator = document.querySelector(".patient-table tbody");
    const doctorId = localStorage.getItem("doctor_id");

    if (!doctorId) {
        alert("Doctor not logged in! Redirecting to login.");
        window.location.href = "doctor_login.html";
        return;
    }

    console.log("Logged-in Doctor ID:", doctorId);

    // Fetch Appointments
    function loadAppointments() {
        // Show loading state
        loadingIndicator.innerHTML = "<tr><td colspan='5'>Loading appointments...</td></tr>";

        fetch(`http://localhost:5002/doctor-appointments/${doctorId}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(appointments => {
                let tbody = document.querySelector(".patient-table tbody");
                tbody.innerHTML = "";

                if (appointments.length === 0) {
                    tbody.innerHTML = "<tr><td colspan='5'>No upcoming appointments</td></tr>";
                    return;
                }

                appointments.forEach(appointment => {
                    let row = `
                        <tr data-id="${appointment.id}">
                            <td>${appointment.patient_name}</td>
                            <td>${appointment.appointment_date}</td>
                            <td>${appointment.appointment_time}</td>
                            <td class="status">${appointment.status}</td>
                            <td>
                                <button class="accept-btn" ${appointment.status !== 'Pending' ? 'disabled' : ''}>✔️</button>
                                <button class="reject-btn" ${appointment.status !== 'Pending' ? 'disabled' : ''}>❌</button>
                                <button class="reschedule-btn" ${appointment.status !== 'Pending' ? 'disabled' : ''}>🔁</button>
                            </td>
                        </tr>`;
                    tbody.innerHTML += row;
                });

                addEventListeners();
            })
            .catch(error => {
                console.error("Error fetching appointments:", error);
                loadingIndicator.innerHTML = `
                    <tr>
                        <td colspan='5'>
                            Failed to load appointments. 
                            <button onclick="loadAppointments()">Retry</button>
                        </td>
                    </tr>
                `;
            });
    }

    loadAppointments();

    // Add Event Listeners
    function addEventListeners() {
        document.querySelectorAll(".accept-btn").forEach(btn => {
            btn.addEventListener("click", () => updateAppointment(btn, "Confirmed"));
        });

        document.querySelectorAll(".reject-btn").forEach(btn => {
            btn.addEventListener("click", () => updateAppointment(btn, "Cancelled"));
        });

        document.querySelectorAll(".reschedule-btn").forEach(btn => {
            btn.addEventListener("click", (event) => openRescheduleModal(event.target));
        });
    }
    
    function updateAppointment(btn, status) {
        let row = btn.closest("tr");
        let id = row.getAttribute("data-id");
        let patientName = row.querySelector("td:first-child").textContent;
        let currentStatus = row.querySelector(".status").textContent.trim();
        
        // Get the current date and time from the row
        let currentDate = row.querySelector("td:nth-child(2)").textContent;
        let currentTime = row.querySelector("td:nth-child(3)").textContent;
    
        // Prevent updating if not in pending status
        if (currentStatus !== 'Pending') {
            showNotification(`Cannot update. Appointment is already ${currentStatus}.`, 'error');
            return;
        }
    
        fetch(`http://localhost:5002/update-appointment/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ 
                status,
                new_date: currentDate,
                new_time: currentTime
            })
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to update appointment');
            }
            return response.json();
        })
        .then(data => {
            row.querySelector(".status").textContent = status;
            
            // Disable buttons after status change
            row.querySelector(".accept-btn").disabled = true;
            row.querySelector(".reject-btn").disabled = true;
            row.querySelector(".reschedule-btn").disabled = true;
            
            // Show notification based on status
            if (status === "Confirmed") {
                showNotification(`Appointment for ${patientName} has been confirmed.`);
            } else if (status === "Cancelled") {
                showNotification(`Appointment for ${patientName} has been cancelled.`, 'error');
            }
        })
        .catch(error => {
            console.error("Error:", error);
            showNotification("Failed to update appointment status.", 'error');
        });
    }

    // Reschedule Modal
    const modal = document.getElementById("reschedule-modal");
    const closeBtn = document.querySelector(".close-btn");

    let rescheduleId;

    function openRescheduleModal(btn) {
        let row = btn.closest("tr");
        let currentStatus = row.querySelector(".status").textContent.trim();

        // Check if appointment can be rescheduled
        if (currentStatus !== 'Pending') {
            showNotification(`Cannot reschedule. Appointment is already ${currentStatus}.`, 'error');
            return;
        }

        rescheduleId = row.getAttribute("data-id");
        modal.style.display = "block";

        // Set min date to today
        const dateInput = document.getElementById("new-date");
        dateInput.min = new Date().toISOString().split('T')[0];
        
        // Reset form
        document.getElementById("new-date").value = '';
        document.getElementById("new-time").value = '';
    }

    closeBtn.onclick = () => modal.style.display = "none";

    // Reschedule Form Submit
    document.getElementById("reschedule-form").addEventListener("submit", (event) => {
        event.preventDefault();
        
        let newDate = document.getElementById("new-date").value;
        let newTime = document.getElementById("new-time").value;
        let row = document.querySelector(`tr[data-id="${rescheduleId}"]`);
        let patientName = row.querySelector("td:first-child").textContent;
        let currentStatus = row.querySelector(".status").textContent.trim();

        // Validate current status
        if (currentStatus !== 'Pending') {
            showNotification(`Cannot reschedule. Appointment is already ${currentStatus}.`, 'error');
            modal.style.display = "none";
            return;
        }

        // Validate date is not in the past
        const currentDate = new Date().toISOString().split('T')[0];
        if (newDate < currentDate) {
            showNotification("Cannot reschedule to a past date.", 'error');
            return;
        }

        // Validate time is not empty
        if (!newTime) {
            showNotification("Please select a time.", 'error');
            return;
        }

        fetch(`http://localhost:5002/update-appointment/${rescheduleId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ 
                status: "Rescheduled", 
                new_date: newDate,
                new_time: newTime
            })
        })
        .then(response => {
            if (!response.ok) {
                // Parse the error response
                return response.json().then(errorData => {
                    throw new Error(errorData.error || 'Failed to reschedule appointment');
                });
            }
            return response.json();
        })
        .then(data => {
            modal.style.display = "none";
            loadAppointments();
            showNotification(`Appointment for ${patientName} has been rescheduled to ${newDate} at ${newTime}`);
        })
        .catch(error => {
            console.error("Reschedule Error:", error);
            showNotification(error.message, 'error');
        });
    });

    // Logout functionality
    document.querySelector(".logout-btn").addEventListener("click", (e) => {
        e.preventDefault();
        localStorage.removeItem("doctor_id");
        window.location.href = "doctor_login.html";
    });
});