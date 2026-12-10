let generatedOTP = "";

// Register User
function registerUser() {
  let name = document.getElementById("regName").value;
  let email = document.getElementById("regEmail").value;
  let phone = document.getElementById("regPhone").value;
  let password = document.getElementById("regPassword").value;
  let confirm = document.getElementById("regConfirm").value;

  if (name === "" || email === "" || phone === "" || password === "" || confirm === "") {
    alert("Please fill all fields");
    return;
  }

  if (password !== confirm) {
    alert("Passwords do not match");
    return;
  }

  let user = {
    name: name,
    email: email,
    phone: phone,
    password: password
  };

  localStorage.setItem("user", JSON.stringify(user));

  alert("Registration successful!");
  window.location.href = "login.html";
}

// Login User
function loginUser() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  let user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("No user found. Please register first.");
    return;
  }

  if (email === user.email && password === user.password) {
    localStorage.setItem("loggedIn", "true");
    alert("Login successful!");
    window.location.href = "events.html";
  } else {
    alert("Invalid email or password");
  }
}

// Send OTP
function sendOTP() {
  let email = document.getElementById("forgotEmail").value;
  let user = JSON.parse(localStorage.getItem("user"));

  if (!user || email !== user.email) {
    alert("Email not registered");
    return;
  }

  generatedOTP = Math.floor(1000 + Math.random() * 9000).toString();

  alert("Your OTP is: " + generatedOTP);
}

// Reset Password
function resetPassword() {
  let otp = document.getElementById("otpInput").value;
  let newPassword = document.getElementById("newPassword").value;

  if (otp !== generatedOTP) {
    alert("Invalid OTP");
    return;
  }

  let user = JSON.parse(localStorage.getItem("user"));
  user.password = newPassword;

  localStorage.setItem("user", JSON.stringify(user));

  alert("Password reset successful!");
  window.location.href = "login.html";
}

// Select Event
function selectEvent(eventName, amount) {
  localStorage.setItem("selectedEvent", eventName);
  localStorage.setItem("selectedAmount", amount);

  window.location.href = "payment.html";
}

// Load Payment Details
function loadPaymentDetails() {
  document.getElementById("payEvent").innerText = localStorage.getItem("selectedEvent");
  document.getElementById("payAmount").innerText = localStorage.getItem("selectedAmount");
}

// Load My Events
function loadMyEvents() {
  let myEvents = JSON.parse(localStorage.getItem("myEvents")) || [];
  let list = document.getElementById("myEventsList");

  if (myEvents.length === 0) {
    list.innerHTML = "<li>No events registered yet.</li>";
  } else {
    myEvents.forEach(function(event) {
      let li = document.createElement("li");
      li.innerText = event;
      list.appendChild(li);
    });
  }
}

// Help Desk
function submitHelp() {
  let name = document.getElementById("helpName").value;
  let email = document.getElementById("helpEmail").value;
  let message = document.getElementById("helpMessage").value;

  if (name === "" || email === "" || message === "") {
    alert("Please fill all fields");
    return;
  }

  alert("Your message has been submitted. We will contact you soon.");
}
function toggleTheme() {
  document.body.classList.toggle("dark-mode");
}
function generateCertificate() {
  let name = document.getElementById("studentName").value;
  let event = document.getElementById("eventName").value;

  if (name === "" || event === "") {
    alert("Please enter student name and event name");
    return;
  }

  let canvas = document.getElementById("certificateCanvas");
  let ctx = canvas.getContext("2d");

  ctx.fillStyle = "#fff8dc";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#1e3a8a";
  ctx.lineWidth = 8;
  ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

  ctx.fillStyle = "#1e3a8a";
  ctx.font = "bold 35px Arial";
  ctx.textAlign = "center";
  ctx.fillText("Certificate of Participation", canvas.width / 2, 90);

  ctx.fillStyle = "#000";
  ctx.font = "22px Arial";
  ctx.fillText("This is proudly presented to", canvas.width / 2, 160);

  ctx.font = "bold 32px Arial";
  ctx.fillText(name, canvas.width / 2, 220);

  ctx.font = "22px Arial";
  ctx.fillText("for successfully participating in", canvas.width / 2, 280);

  ctx.font = "bold 28px Arial";
  ctx.fillText(event, canvas.width / 2, 335);

  ctx.font = "18px Arial";
  ctx.fillText("College Fest 2026", canvas.width / 2, 390);

  ctx.font = "16px Arial";
  ctx.fillText("Date: " + new Date().toLocaleDateString(), canvas.width / 2, 430);
}

function downloadCertificate() {
  let canvas = document.getElementById("certificateCanvas");
  let link = document.createElement("a");

  link.download = "Participation_Certificate.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}
function startCountdowns() {
  let countdowns = document.querySelectorAll(".countdown");

  countdowns.forEach(function (countdown) {
    let eventDate = new Date(countdown.getAttribute("data-date")).getTime();

    setInterval(function () {
      let now = new Date().getTime();
      let distance = eventDate - now;

      if (distance <= 0) {
        countdown.innerHTML = "Event Started!";
        return;
      }

      let days = Math.floor(distance / (1000 * 60 * 60 * 24));
      let hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
      let minutes = Math.floor((distance / (1000 * 60)) % 60);
      let seconds = Math.floor((distance / 1000) % 60);

      countdown.innerHTML =
        "Starts in: " +
        days +
        " Days " +
        hours +
        " Hours " +
        minutes +
        " Minutes " +
        seconds +
        " Seconds";
    }, 1000);
  });
}

window.addEventListener("load", startCountdowns);
let defaultSeats = {
  CodingCompetition: 20,
  PaperPresentation: 25,
  DanceCompetition: 15,
  SingingCompetition: 18,
  Photography: 12,
  DrawingCompetition: 10
};

function loadSeats() {
  for (let eventId in defaultSeats) {
    if (localStorage.getItem("seats_" + eventId) === null) {
      localStorage.setItem("seats_" + eventId, defaultSeats[eventId]);
    }

    let seatElement = document.getElementById("seats-" + eventId);

    if (seatElement) {
      seatElement.innerText = localStorage.getItem("seats_" + eventId);
    }
  }
}

function selectEventWithSeats(eventName, amount, eventId) {
  let seatsLeft = parseInt(localStorage.getItem("seats_" + eventId));

  if (seatsLeft <= 0) {
    alert("Sorry, seats are full for " + eventName);
    return;
  }

  localStorage.setItem("selectedEvent", eventName);
  localStorage.setItem("selectedAmount", amount);
  localStorage.setItem("selectedEventId", eventId);

  window.location.href = "payment.html";
}

function makePayment() {
  let method = document.getElementById("paymentMethod").value;

  if (method === "") {
    alert("Please select payment method");
    return;
  }

  let eventName = localStorage.getItem("selectedEvent");
  let eventId = localStorage.getItem("selectedEventId");

  let seatsLeft = parseInt(localStorage.getItem("seats_" + eventId));

  if (seatsLeft <= 0) {
    alert("Seats are already full.");
    return;
  }

  seatsLeft = seatsLeft - 1;
  localStorage.setItem("seats_" + eventId, seatsLeft);

  let myEvents = JSON.parse(localStorage.getItem("myEvents")) || [];
  myEvents.push(eventName);
  localStorage.setItem("myEvents", JSON.stringify(myEvents));

  alert("Payment successful! Event registered.");
  window.location.href = "myevents.html";
}

window.addEventListener("load", loadSeats);
function showRecommendations() {
  let myEvents = JSON.parse(localStorage.getItem("myEvents")) || [];
  let list = document.getElementById("recommendationList");

  list.innerHTML = "";

  let recommendations = [];

  myEvents.forEach(function(eventName) {
    if (
      eventName.includes("Coding") ||
      eventName.includes("Paper Presentation")
    ) {
      recommendations.push("Hackathon");
      recommendations.push("Technical Quiz");
      recommendations.push("Project Expo");
    }

    if (
      eventName.includes("Dance") ||
      eventName.includes("Singing")
    ) {
      recommendations.push("Drama");
      recommendations.push("Fashion Show");
      recommendations.push("Music Band");
    }

    if (
      eventName.includes("Drawing") ||
      eventName.includes("Photography")
    ) {
      recommendations.push("Poster Making");
      recommendations.push("Short Film");
      recommendations.push("Art Exhibition");
    }
  });

  recommendations = [...new Set(recommendations)];

  if (recommendations.length === 0) {
    list.innerHTML = "<li>Register for some events to get recommendations.</li>";
    return;
  }

  recommendations.forEach(function(event) {
    let li = document.createElement("li");
    li.innerText = event;
    list.appendChild(li);
  });
}
function sendMessage() {
  let input = document.getElementById("userMessage");
  let message = input.value.trim();

  if (message === "") {
    alert("Please enter a message");
    return;
  }

  addMessage(message, "user-message");
  input.value = "";

  setTimeout(function () {
    let reply = getBotReply(message);
    addMessage(reply, "bot-message");
  }, 500);
}

function addMessage(text, className) {
  let chatBox = document.getElementById("chatBox");

  let msg = document.createElement("div");
  msg.className = className;
  msg.innerText = text;

  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotReply(message) {
  message = message.toLowerCase();

  if (message.includes("timing") || message.includes("time")) {
    return "Event timings are available on the Events page. Most events start between 10 AM and 3 PM.";
  }

  if (message.includes("venue") || message.includes("place")) {
    return "Venues are mentioned in each event card, such as Lab 1, Auditorium, Seminar Hall, and Open Stage.";
  }

  if (message.includes("fee") || message.includes("payment")) {
    return "Each event has a registration fee. You can pay through UPI, Card, or Net Banking.";
  }

  if (message.includes("register")) {
    return "To register, go to the Events page, click Register, complete payment, and your event will appear in My Events.";
  }

  if (message.includes("certificate")) {
    return "You can generate and download your participation certificate from the Certificate page.";
  }

  if (message.includes("seat")) {
    return "Seat availability is shown on each event card. Seats decrease after successful registration.";
  }

  if (message.includes("hello") || message.includes("hi")) {
    return "Hello! You can ask me about event timing, venue, fee, registration, seats, or certificates.";
  }

  return "Sorry, I did not understand. Please ask about timing, venue, fee, registration, seats, or certificates.";
}