const token = "90934925|-31949249215419819|90959374";
const dbName = "SCHOOL-DB";
const relName = "STUDENT-TABLE";


function getFormData() {
  return {
    Roll_No: document.getElementById("rollNo").value,
    Full_Name: document.getElementById("fullName").value,
    Class: document.getElementById("studentClass").value,
    Birth_Date: document.getElementById("birthDate").value,
    Address: document.getElementById("address").value,
    Enrollment_Date: document.getElementById("enrollmentDate").value
  };
}

function saveData() {
  const data = getFormData();
  if (!data.Roll_No || !data.Full_Name) {
    alert("Please fill all required fields!");
    return;
  }

  const req = createPUTRequest(token, JSON.stringify(data), dbName, relName);

  jQuery.ajaxSetup({ async: false });
  $.post("http://api.login2explore.com:5577/api/iml", req, function(result) {
    alert("Record saved successfully!");
    console.log(result);
  }).fail(function(err) {
    alert("Error: " + JSON.stringify(err));
  });
  jQuery.ajaxSetup({ async: true });
}

// Update existing record
function updateData() {
  const data = getFormData();
  const rollNo = data.Roll_No;

  if (!rollNo) {
    alert("Roll No is required for update!");
    return;
  }

  const keyObj = { Roll_No: rollNo };
  const req = createUPDATERecordRequest(token, JSON.stringify(data), dbName, relName, JSON.stringify(keyObj));

  jQuery.ajaxSetup({ async: false });
  $.post("http://api.login2explore.com:5577/api/iml", req, function(result) {
    alert("Record updated successfully!");
    console.log(result);
  }).fail(function(err) {
    alert("Error: " + JSON.stringify(err));
  });
  jQuery.ajaxSetup({ async: true });
}
