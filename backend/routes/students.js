const express = require('express');
const router = express.Router();
const studentsController = require('../controllers/studentsController');
const { validateStudent } = require('../middleware/validate');

router.get('/', studentsController.getAll);
router.get('/:id', studentsController.getById);
router.post('/', validateStudent, studentsController.create);
router.put('/:id', validateStudent, studentsController.update);
router.delete('/:id', studentsController.delete);
router.get('/section/:sectionId', studentsController.getBySection);

module.exports = router;