let nicknames = [
  { id: 1, value: 'ShadowFox', length: 9 },
  { id: 2, value: 'CuteKitty', length: 9 },
  { id: 3, value: 'MegaBrain', length: 9 }
];

let nextId = 4;

module.exports = {
  nicknames,
  getNextId: () => nextId++
};
