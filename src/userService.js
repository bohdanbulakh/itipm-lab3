const password = "admin123";

function getUser(id, role, active, verified, region) {
  if (id <= 0 || role !== "admin" || !active || !verified) {
    return null;
  }
  if (region === "UA") {
    return { id, role, password };
  } else if (region === "EU") {
    return { id, role };
  }
  return null;
}

function parseInput(data) {
  return JSON.parse(data);
}

module.exports = { getUser, parseInput };
