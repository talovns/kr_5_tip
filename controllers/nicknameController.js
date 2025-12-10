const { nicknames, getNextId } = require('../data/nicknames');

function generateRandomNickname(length = 8) {
  const parts = [
    'Super',
    'Ultra',
    'Mega',
    'Hyper',
    'Turbo',
    'Shadow',
    'Neon',
    'Fox',
    'Cat',
    'Tiger',
    'Coder',
    'Wizard',
    'Panda',
    'Dragon'
  ];

  let base = '';
  while (base.length < length) {
    const part = parts[Math.floor(Math.random() * parts.length)];
    base += part;
  }

  return base.slice(0, length);
}

exports.generateNickname = (req, res) => {
  const { length = '10' } = req.query;

  const parsedLength = parseInt(length, 10);
  const safeLength = Number.isNaN(parsedLength) ? 10 : Math.max(3, Math.min(parsedLength, 20));

  const nickname = generateRandomNickname(safeLength);

  res.json({
    success: true,
    nickname,
    length: safeLength
  });
};

exports.getAllNicknames = (req, res) => {
  res.json(nicknames);
};

exports.getNicknameById = (req, res) => {
  const { id } = req.params;
  const nickname = nicknames.find((n) => n.id === Number(id));

  if (!nickname) {
    return res.status(404).json({ message: 'Nickname not found' });
  }

  res.json(nickname);
};

exports.createNickname = (req, res) => {
  const { length = 10 } = req.body;

  const parsedLength = parseInt(length, 10);
  const safeLength = Number.isNaN(parsedLength) ? 10 : Math.max(3, Math.min(parsedLength, 20));

  const value = generateRandomNickname(safeLength);

  const newNickname = {
    id: getNextId(),
    value,
    length: safeLength
  };

  nicknames.push(newNickname);
  res.status(201).json(newNickname);
};

exports.updateNickname = (req, res) => {
  const { id } = req.params;
  const { value } = req.body;

  const nickname = nicknames.find((n) => n.id === Number(id));

  if (!nickname) {
    return res.status(404).json({ message: 'Nickname not found' });
  }

  if (value !== undefined) nickname.value = value;

  res.json(nickname);
};

exports.deleteNickname = (req, res) => {
  const { id } = req.params;

  const index = nicknames.findIndex((n) => n.id === Number(id));

  if (index === -1) {
    return res.status(404).json({ message: 'Nickname not found' });
  }

  const deleted = nicknames.splice(index, 1)[0];

  res.json({
    message: 'Nickname deleted',
    deleted
  });
};
