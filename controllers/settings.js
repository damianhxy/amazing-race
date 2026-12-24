require("dotenv").config();

function parseTrustProxy(value) {
  if (!value || value === "false") return false;
  if (value === "true") return true;
  if (/^\d+$/.test(value)) return Number(value); // hop count
  return value; // addresses, subnets or names such as "loopback"
}

exports.PORT = process.env.PORT || 5000;
exports.SECRET = process.env.SESSION_SECRET;
exports.TRUST_PROXY = parseTrustProxy(process.env.TRUST_PROXY);
exports.HASH_ROUNDS = 10;
