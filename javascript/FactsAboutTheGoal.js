//Su Myat Noe Htet
// Used the window.open() to open external websites in a new tag by adding "_blank" --> 
function openInformation(){
	window.open("https://globalgoals.org/goals/15-life-on-land/", "_blank");
}

function openAction(){
	window.open("https://globalgoals.org/take-action/?id=1", "_blank");
}

function openPage(){
	window.open("https://education.nationalgeographic.org/resource/deforestation/", "_blank");
}

//I created separate functions to display different quiz questions, images, answer options and relevant website links using getElementById(). 

function Question1() {
	document.getElementById("question-text").innerHTML = "1. Biodiversity is collective term for the huge array of living organisms including humans. What does Biodiversity mean?";
	document.getElementById("question-link").href = "https://teagasc.ie/news--events/daily/what-is-biodiversity-and-how-can-we-help/";
	document.getElementById("question-link").innerHTML = "1. What is biodiversity and how can we help?";
	document.getElementById("image").src = "images/biodiversity.png";
	document.getElementById("answer1-label").innerHTML = "The total number of animals living in a particular forest.";
	document.getElementById("answer2-label").innerHTML = "The balance between temperature, rainfall and atmospheric conditions.";
	document.getElementById("answer3-label").innerHTML = "The number of natural resources available for human consumption.";
	document.getElementById("answer4-label").innerHTML = "The variety of living organisms, including species and ecosystem diversity.";
}

function Question2() {
	document.getElementById("question-text").innerHTML = "2. Why is biodiversity important?";
	document.getElementById("question-link").href = "https://www.conservation.org/news/why-is-biodiversity-important";
	document.getElementById("question-link").innerHTML = "2. Why is biodiversity important?";
	document.getElementById("image").src = "images/ImportanceOfBiodiversity.png";
	document.getElementById("answer1-label").innerHTML = "Wildlife supports the healthy ecosystems that we rely on.";
	document.getElementById("answer2-label").innerHTML = "Keeping biodiverse ecosystems intact helps humans stay healthy.";
	document.getElementById("answer3-label").innerHTML = "Biodiversity is an essential part of the solution to climate change.";
	document.getElementById("answer4-label").innerHTML = "All of the above.";
}


function Question3(){
	document.getElementById("question-text").innerHTML = "3. What action can protect our planet?";
	document.getElementById("question-link").href = "https://www.un.org/en/actnow/ten-actions";
	document.getElementById("question-link").innerHTML = "3. What action can protect our planet?";
	document.getElementById("image").src = "images/HealthyPlanet.png";
	document.getElementById("answer1-label").innerHTML = "Expanding urban areas without considering wildlife habitats.";
	document.getElementById("answer2-label").innerHTML = "Replacing natural forests with large industrial developments.";
	document.getElementById("answer3-label").innerHTML = "Protecting forests, restoring ecosystems, and preserving biodiversity.";
	document.getElementById("answer4-label").innerHTML = "Increasing the use of natural resources without limits.";
}

//Used a variable to keep the current question number. 
let Question = 1;

//Used the AnswerSubmit() function to check users' selected answers 
function AnswerSubmit(){
	
	let answer1 = document.getElementById("answer1").checked;
	let answer2 = document.getElementById("answer2").checked;
	let answer3 = document.getElementById("answer3").checked;
	let answer4 = document.getElementById("answer4").checked;
	
	if (Question > 3){
		alert("The quiz is completed!");
		return;
	}

	if (!(answer1 || answer2 || answer3 || answer4)){
		alert("Please select an answer.");
		return;
	}

	switch(Question){
		case 1:
			if (answer4 == true){
				alert("That is correct answer!");
				Question = Question + 1;
				Question2();
			} else {
				alert("Incorrect!");
			}
			break;
			
		case 2:
			if (answer4 == true){
				alert("That is correct answer!");
				Question = Question + 1;
				Question3();
			} else {
				alert("Incorrect!");
			}
				break;
			
		case 3:
			if (answer3 == true){
				alert("That is correct answer! Quiz Completed!");
				Question = Question + 1;
				
				document.getElementById("question-text").innerHTML = "Congratulations! You have completed the quiz!";
				
				document.getElementById("question-link").style.display = "none";
				document.getElementById("question1-image").style.display = "none";
				document.getElementById("question1-answers").style.display = "none";

			} else {
				alert("Incorrect!");
			}
				break;
			
	}
	
	
	document.getElementById("answer1").checked = false;
	document.getElementById("answer2").checked = false;
	document.getElementById("answer3").checked = false;
	document.getElementById("answer4").checked = false;
				
}

// Used openSubmit() function to collect users' information

function openSubmit(){
	let name = document.getElementById("YourName").value;
	let email = document.getElementById("Email").value;
	let phone = document.getElementById("Phone").value;
	
	if (name == "" || email == "" || phone == ""){
		alert("Please fill in all information.");
		return;
	}
	else{
		document.getElementById("AppointmentForm").style.display = "none";
		document.getElementById("SuccessMessage").style.display= "block";
	}
}