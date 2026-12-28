function greet(name) {
  return "Hello, " + name + "!";
}

if (typeof document !== "undefined") {
  document.getElementById("message").textContent = greet("UCP students");

  const env = typeof APP_ENV === "undefined" ? "development" : APP_ENV;
  const version = typeof APP_VERSION === "undefined" ? "my PC" : APP_VERSION;

  document.getElementById("env").textContent =
      "Environment: " + env + " | Version: " + version;
}

if (typeof module !== "undefined") {
  module.exports = { greet };
}