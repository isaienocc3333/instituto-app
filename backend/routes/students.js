const express = require('express');
const router = express.Router();
const studentsController = require('../controllers/studentsController');
const { validateStudent } = require('../middleware/validate');

router.get('/', studentsController.getAll);
router.get('/:id', studentsController.getById);
router.get('/section/:sectionId', studentsController.getBySection);
router.get('/search/:nie', studentsController.searchByNie);
router.post('/', validateStudent, studentsController.create);
router.put('/:id', validateStudent, studentsController.update);
router.put('/:id/photo', studentsController.updatePhoto); // ← NUEVA RUTA
router.delete('/:id', studentsController.delete);

module.exports = router;