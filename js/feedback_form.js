// // Function to handle emoji selection
// function selectEmoji(element) {
//     document.querySelectorAll('.emoji').forEach(emoji => emoji.classList.remove('selected'));
//     element.classList.add('selected');
// }

// // Function to submit feedback
// async function submitFeedback() {
//     const selectedEmoji = document.querySelector('.emoji.selected');
//     const feedbackText = document.getElementById('feedbackText').value.trim();

//     if (!selectedEmoji || feedbackText === '') {
//         alert('Please select an emoji and provide feedback before submitting.');
//         return;
//     }

//     const feedbackData = {
//         rating: selectedEmoji.textContent,   // Use feedbackData object properly
//         feedback: feedbackText
//     };

//     try {
//         const response = await fetch('http://localhost:5002/submit-feedback', { 
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json'
//             },
//             body: JSON.stringify(feedbackData)   // Use feedbackData here
//         });

//         if (response.ok) {
//             alert('Feedback submitted successfully!');
//             document.querySelectorAll('.emoji').forEach(emoji => emoji.classList.remove('selected'));
//             document.getElementById('feedbackText').value = '';
//         } else {
//             alert('Failed to submit feedback. Please try again.');
//         }
//     } catch (error) {
//         console.error('Error:', error);
//         alert('An error occurred. Please try again later.');
//     }
// }

// Function to handle emoji selection
function selectEmoji(element) {
    document.querySelectorAll('.emoji').forEach(emoji => emoji.classList.remove('selected'));
    element.classList.add('selected');
}

// Function to submit feedback
async function submitFeedback() {
    const selectedEmoji = document.querySelector('.emoji.selected');
    const feedbackText = document.getElementById('feedbackText').value.trim();

    if (!selectedEmoji || feedbackText === '') {
        alert('Please select an emoji and provide feedback before submitting.');
        return;
    }

    const feedbackData = {
        rating: selectedEmoji.textContent,   // Use feedbackData object properly
        feedback: feedbackText
    };

    try {
        const response = await fetch('http://localhost:5002/submit-feedback', { 
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(feedbackData)   // Use feedbackData here
        });

        if (response.ok) {
            alert('Feedback submitted successfully!');

            // ✅ Redirecting to index.html after 2 seconds
            setTimeout(() => {
                window.location.href = "index1.html";
            }, 2000);

            document.querySelectorAll('.emoji').forEach(emoji => emoji.classList.remove('selected'));
            document.getElementById('feedbackText').value = '';
        } else {
            alert('Failed to submit feedback. Please try again.');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred. Please try again later.');
    }
}
