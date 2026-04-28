const password = "admin123";

function getUser(id, role, active, verified, region) {
  if (id > 0) {
    if (role == "admin") {
      if (active) {
        if (verified) {
          if (region == "UA") {
            return { id, role, password };
          } else if (region == "EU") {
            return { id, role };
          } else {
            return null;
          }
        }
      }
    }
  }
  return null;
}

function parseInput(data) {
  return eval(data);
}

module.exports = { getUser, parseInput };
