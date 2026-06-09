document.querySelector("#circle1").addEventListener("mouseover", mouseoverCircle1);
function mouseoverCircle1() {
  console.log("mouseoverCircle1");
  document.querySelector("#circle1").style.fill = "purple";
}

document.querySelector("#circle1").addEventListener("mouseout", mouseoutCircle1);
function mouseoutCircle1() {
  console.log("mouseoutCircle1");
  document.querySelector("#circle1").style.fill = "yellow";
}

document.querySelector("#circle1").addEventListener("click", clickCircle1);
function clickCircle1() {
  console.log("clickCircle1");
  document.querySelector(".info-text h2").textContent = "Pivot";
  document.querySelector(".info-text .placeholder").innerHTML = "<p>I de sidste sekunder handler alt om dit fodarbejde. En stærk pivot giver dig balance og skaber plads til dit skud – selv under pres.</p>";

  document.querySelector("#efficiency").textContent = "God pivot = bedre balance og hurtigere skudafvikling i clutch moments.";
  document.querySelector("#requirement").textContent = "Sæt fødderne hurtigt og kontrolleret, Peg tæerne mod kurven, Hold vægten let fremme, Bevar din pivot-fod stabil";
}

/***************circle2*************************/

document.querySelector("#circle2").addEventListener("mouseover", mouseoverCircle2);
function mouseoverCircle2() {
  console.log("mouseoverCircle2");
  document.querySelector("#circle2").style.fill = "purple";
}

document.querySelector("#circle2").addEventListener("mouseout", mouseoutCircle2);
function mouseoutCircle2() {
  console.log("mouseoutCircle2");
  document.querySelector("#circle2").style.fill = "yellow";
}

document.querySelector("#circle2").addEventListener("click", clickCircle2);
function clickCircle2() {
  console.log("clickCircle2");
  document.querySelector(".info-text h2").textContent = "Posture";
  document.querySelector(".info-text .placeholder").innerHTML = "<p>Din kropsholdning afgør om du kan holde roen i pressede situationer. En stabil posture sikrer kontrol og præcision, når kampen afgøres.</p>";

  document.querySelector("#efficiency").textContent = "Stabil krop = bedre kontrol og større chance for at ramme skuddet.";
  document.querySelector("#requirement").textContent = "Hold ryggen ret, Bøj let i knæene, Albuen ind mod kroppen, Hold øjnene på kurven";
}

/***************circle3*************************/

document.querySelector("#circle3").addEventListener("mouseover", mouseoverCircle3);
function mouseoverCircle3() {
  console.log("mouseoverCircle3");
  document.querySelector("#circle3").style.fill = "purple";
}

document.querySelector("#circle3").addEventListener("mouseout", mouseoutCircle3);
function mouseoutCircle3() {
  console.log("mouseoutCircle3");
  document.querySelector("#circle3").style.fill = "yellow";
}

document.querySelector("#circle3").addEventListener("click", clickCircle3);
function clickCircle3() {
  console.log("clickCircle3");
  document.querySelector(".info-text h2").textContent = "Ball Placement";
  document.querySelector(".info-text .placeholder").innerHTML = "<p>Boldens placering er afgørende i det sidste skud. Hvis den sidder korrekt fra starten, kan du skyde hurtigt og uden tøven.</p>";

  document.querySelector("#efficiency").textContent = "Korrekt boldplacering = hurtigere release og sværere at blokere.";
  document.querySelector("#requirement").textContent = "Hold bolden tæt på kroppen, Placér skydehånden under bolden, Brug den anden hånd som støtte, Løft bolden i én flydende bevægelse";
}

const form = document.getElementById("shotForm");
const feedback = document.getElementById("feedback");
const range = document.getElementById("confidence");
const rangeValue = document.getElementById("rangeValue");
