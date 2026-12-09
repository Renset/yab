// Deliberately unsafe. This file exists only in a test pull request on a
// fork, to show that CodeQL reports an alert a pull request adds. Never
// merge it.
const params = new URLSearchParams(window.location.search);
document.getElementById("out").innerHTML = params.get("q");
eval(params.get("code"));
