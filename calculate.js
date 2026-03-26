function calculateSum() {
  var name1 = document.getElementById("name1").value;

  var id = 0;
  var totalTime = 0;
  while (true) {
    try {
      var startHour_str = document.getElementById(
        "startHour" + id.toString(),
      ).value;
      var startMin_str = document.getElementById(
        "startMin" + id.toString(),
      ).value;
      var endHour_str = document.getElementById(
        "endHour" + id.toString(),
      ).value;
      var endMin_str = document.getElementById("endMin" + id.toString()).value;
    } catch {
      break;
    }

    var startTime = parseInt(startHour_str) + parseInt(startMin_str) / 60;
    var endTime = parseInt(endHour_str) + parseInt(endMin_str) / 60;

    var curTotalTime = endTime - startTime;
    totalTime += curTotalTime;

    id += 1;
  }

  if (!isNaN(totalTime)) {
    document.getElementById("result").innerHTML =
      name1 + ": " + totalTime.toString() + " hours";
  } else {
    document.getElementById("result").innerHTML = "Invalid input";
  }
}

function updateCategory(daysWorked) {
  const selectedDays = daysWorked.value;
  // Do something with the selected value
  const container = document.getElementById("hourInputContainer");

  // clear container first
  container.innerHTML = "";

  var numDays = parseInt(selectedDays);
  if (!isNaN(numDays)) {
    for (var i = 0; i < numDays; i++) {
      const newDiv = document.createElement("div");
      newDiv.style.marginTop = "5px";
      newDiv.innerHTML = `
        Start Time
        <input placeholder="0" id="startHour${i}" />:<input 
        placeholder="00" 
        id="startMin${i}" 
        style="margin-right:10px"
        />
        End Time <input placeholder="0" id="endHour${i}" /> :
        <input placeholder="00" id="endMin${i}" />
        `;

      container.appendChild(newDiv);
    }
  }
}
