function switchOff(){
  document.getElementById("bulbImage").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-off-img.png";
  document.getElementById("catImage").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/cat-eyes-img.png";
  document.getElementById("headingElement").textContent="Switched Off";
  document.getElementById("offSwitch").style.backgroundColor = "#a8a8a8";
  document.getElementById("onSwitch").style.backgroundColor = "#13c906";
}
function switchOn(){
  document.getElementById("bulbImage").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-on-img.png";
  document.getElementById("catImage").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/cat-img.png";
  document.getElementById("headingElement").textContent="Switched On";
  document.getElementById("offSwitch").style.backgroundColor = "#05b3b3";
  document.getElementById("onSwitch").style.backgroundColor = "#a8a8a8";
}