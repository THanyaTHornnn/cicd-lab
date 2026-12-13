// Times are minutes since midnight. Back-to-back sessions do not clash.
function hasClash(a, b) {
  return a.room === b.room &&
    a.day === b.day &&
    a.start < b.end &&
    b.start < a.end;
}

module.exports = { hasClash };
