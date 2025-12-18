const b64 = "aHR0cHM6Ly9saW5rLm1lL29saXZpYWhhcnJpcw==";
const DEST = atob(b64);
document.getElementById("goBtn").addEventListener("click", () => {
  window.location.href = DEST;
});