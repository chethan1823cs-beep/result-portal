function checkResult() {

    var usn = document.getElementById("usn").value.trim();
    var dob = document.getElementById("dob").value.trim();

    if (usn === "24SUUBEECE156" && dob === "28/02/2006") {

        window.location.href = "result.pdf";

    } else {

        document.getElementById("msg").innerHTML =
        "Invalid USN or Date of Birth";

    }

}