
// Toggles the image size between small and normal when clicked
document.addEventListener("DOMContentLoaded", function(event) {
   
    var thumbnailElement = document.getElementById("smart_thumbnail");
    thumbnailElement.className = "small";
    thumbnailElement.addEventListener("click", function() {
        
    if (thumbnailElement.className == "small") 
        {
        thumbnailElement.className = ""; 
        } 
        else 
        {
        thumbnailElement.className = "small"; 
        }
    });
});

// Handles form submission, validates input fields (name, email, message), 
// and prevents default submission if any field is invalid
const form = document.getElementById('contact-form');

// Add an event listener for form submission

form.addEventListener('submit', function(event) {

  event.preventDefault(); // Prevent the default form submission behavior

  // Get the form field values

  const name = document.getElementById('name').value.trim();

  const email = document.getElementById('email').value.trim();

  const message = document.getElementById('message').value.trim();

  // Validate name field

  if (name === '') {

    alert('Please enter your name.');

    return;

  }

  // Validate email field

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {

    alert('Please enter a valid email address.');

    return;

  }

  // Validate message field

  if (message === '') {

    alert('Please enter a message.');

    return;

  }

  // If all validations pass, submit the form

  form.submit();

});

// Toggles the sidebar visibility
//Changes button text between "Expand to Comment" and "Collapse to Comment" 

function toggleNav() {
  let sidebar = document.getElementById("mySidebar");
  let collps = document.getElementById("collps");
  let btn = document.querySelector(".openbtn");

  if (sidebar.style.width === "250px") {
    sidebar.style.width = "0";
    collps.style.marginRight = "0";
    btn.innerHTML = "<< Expand<br>Feedback";  // Change button text back to open
  } else {
    sidebar.style.width = "250px";
    collps.style.marginRight = "250px";
    btn.innerHTML = "Collapse<br>Feedback>>";  // Change button text to close
  }
}