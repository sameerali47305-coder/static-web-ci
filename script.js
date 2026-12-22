function greet(name) {
  return "Hello, " + name + "!";
}

if (typeof document !== "undefined") {
  document.getElementById("message").textContent = greet("UCP students");
}

if (typeof module !== "undefined") {
  module.exports = { greet };
}
