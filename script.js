/* =========================================
   MZ FITNESS - script.js
   This file controls what the website DOES.

   jQuery in one line:
   $("#weight") means "find the element with id weight"
   $(".hero-text") means "find all elements with class hero-text"

   Bootstrap already runs the phone menu and the FAQ,
   so we do not need code for them here.
   ========================================= */

// Wait until the page is ready, then run our code
$(document).ready(function () {

  // ----- 1. HOME PAGE: welcome text fades in -----
  $(".hero-text").hide().fadeIn(1000);


  // ----- 2. HOME PAGE: change the quote every 5 seconds -----
  let quotes = [
    "Small steps every day become big results.",
    "You do not have to be perfect. Just begin.",
    "Your only competition is yesterday's you."
  ];
  let quoteNumber = 0;

  function showNextQuote() {
    quoteNumber = quoteNumber + 1;

    // After the last quote, go back to the first one
    if (quoteNumber === quotes.length) {
      quoteNumber = 0;
    }

    $("#quote-text").text(quotes[quoteNumber]);
  }

  setInterval(showNextQuote, 5000);   // 5000 milliseconds = 5 seconds


  // ----- 3. SERVICES PAGE: BMI calculator -----
  $("#bmi-form").submit(function (event) {
    event.preventDefault();   // stop the page from reloading

    // Step 1: get the numbers the visitor typed
    let weight = Number($("#weight").val());
    let heightCm = Number($("#height").val());

    // Step 2: check the numbers make sense
    if (weight < 20 || weight > 400 || heightCm < 100 || heightCm > 250) {
      showMessage("#bmi-result", "Please enter your weight in kg and height in cm.", "alert-danger");
      return;   // stop here
    }

    // Step 3: BMI = weight / (height in meters x height in meters)
    let heightM = heightCm / 100;
    let bmi = weight / (heightM * heightM);
    bmi = Number(bmi.toFixed(1));   // keep 1 number after the dot

    // Step 4: find the group
    let group;
    if (bmi < 18.5) {
      group = "Underweight";
    } else if (bmi < 25) {
      group = "Healthy weight";
    } else if (bmi < 30) {
      group = "Overweight";
    } else {
      group = "Obese";
    }

    // Step 5: show the answer
    showMessage("#bmi-result", "Your BMI is " + bmi + " (" + group + ")", "alert-success");
  });


  // ----- 4. CONTACT PAGE: check the form -----
  $("#join-form").submit(function (event) {
    event.preventDefault();

    // Step 1: get what the visitor typed (trim removes extra spaces)
    let name = $("#name").val().trim();
    let email = $("#email").val().trim();
    let plan = $("#plan").val();
    let question = $("#question").val().trim();

    // Step 2: check each box, one by one
    if (name === "") {
      showMessage("#form-message", "Please enter your name.", "alert-danger");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      showMessage("#form-message", "Please enter a correct email address.", "alert-danger");
      return;
    }
    if (plan === "") {
      showMessage("#form-message", "Please choose a plan.", "alert-danger");
      return;
    }
    if (plan === "Question" && question === "") {
      showMessage("#form-message", "Please type your question.", "alert-danger");
      return;
    }

    // Step 3: everything is correct, so say thank you
    // NOTE: this is a front-end project, so the form is not really sent or saved.
    showMessage("#form-message", "Thank you, " + name + "! Your form is complete.", "alert-success");
    this.reset();   // empty the form
  });


  // ----- 5. HELPER: shows a message in a Bootstrap alert box -----
  // alert-danger is red, alert-success is green, d-none means hidden
  function showMessage(place, text, type) {
    $(place).removeClass("d-none alert-danger alert-success").addClass(type).text(text);
  }

});
