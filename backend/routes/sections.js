const express = require('express');
const router = express.Router();
const sectionsController = require('../controllers/sectionsController');
const { validateSection } = require('../middleware/validate');

router.get('/', sectionsController.getAll);
router.get('/:id', sectionsController.getById);
router.post('/', validateSection, sectionsController.create);
router.put('/:id', validateSection, sectionsController.update);
router.delete('/:id', sectionsController.delete);
router.get('/:id/students', sectionsController.getStudents);

module.exports = router;