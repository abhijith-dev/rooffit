const { Router } = require('express');
const ContentController = require('../controllers');
const ContentService = require('../services');
const contentRepository = require('../repository');

const upload = require('../middlewares/media');


const contentService = new ContentService(contentRepository);
const contentController = new ContentController(contentService);

const router = Router();

router.get('/contents', contentController.getContent.bind(contentController));
router.post('/projects',upload.single('file'), contentController.createProject.bind(contentController));
router.put('/projects', contentController.updateProject.bind(contentController));
router.delete('/projects', contentController.deleteProject.bind(contentController));
router.post('/contact', contentController.submitContactForm.bind(contentController));
router.get('/contact', contentController.getContactSubmissions.bind(contentController));

module.exports = router;