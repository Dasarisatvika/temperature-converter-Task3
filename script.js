function convertTemp() {
  let degree = document.getElementById("degree").value;
  let type = document.getElementById("type").value;
  let result = document.getElementById("result");

  if (degree === "") {
    result.value = "Enter value";
    return;
  }

  if (type === "fahrenheit") {
    result.value = ((degree - 32) * 5 / 9).toFixed(4) + " °C";
  } else {
    result.value = ((degree * 9 / 5) + 32).toFixed(4) + " °F";
  }
}
