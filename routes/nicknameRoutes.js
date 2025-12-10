const express = require('express');
const router = express.Router();

const nicknameController = require('../controllers/nicknameController');

router.get('/generate', nicknameController.generateNickname);
router.get('/', nicknameController.getAllNicknames);
router.get('/:id', nicknameController.getNicknameById);
router.post('/', nicknameController.createNickname);
router.put('/:id', nicknameController.updateNickname);
router.delete('/:id', nicknameController.deleteNickname);

module.exports = router;
