document.getElementById('convertBtn').addEventListener('click', function() {
  let tempValue = document.getElementById('tempInput').value;
  let unit = document.getElementById('unitSelect').value;
  let resultDiv = document.getElementById('result');

  // Validate input
  if (tempValue === '' || isNaN(tempValue)) {
    resultDiv.innerHTML = "❌ Please enter a valid number!";
    resultDiv.style.color = "red";
    return;
  }
  resultDiv.style.color = "#222"; // Reset color

  tempValue = parseFloat(tempValue);

  let celsius, fahrenheit, kelvin;

  // Conversion logic
  if (unit === "C") {
    celsius = tempValue;
    fahrenheit = (tempValue * 9/5) + 32;
    kelvin = tempValue + 273.15;
  } else if (unit === "F") {
    celsius = (tempValue - 32) * 5/9;
    fahrenheit = tempValue;
    kelvin = celsius + 273.15;
  } else if (unit === "K") {
    celsius = tempValue - 273.15;
    fahrenheit = (celsius * 9/5) + 32;
    kelvin = tempValue;
  }

  // Display Results
  resultDiv.innerHTML = `
    🌡 Converted Temperatures:
    <br> Celsius: ${celsius.toFixed(2)} °C
    <br> Fahrenheit: ${fahrenheit.toFixed(2)} °F
    <br> Kelvin: ${kelvin.toFixed(2)} K
  `;
});
