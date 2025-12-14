function numberOfOcc(str) {
  let map = new Map();

  for (let ch of str.toLowerCase()) {
    if (map.has(ch)) {
      map.set(ch, map.get(ch) + 1);
    } else {
      map.set(ch, 1);
    }
  }
  return map;
}