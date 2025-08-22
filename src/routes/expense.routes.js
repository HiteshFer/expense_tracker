const router = require('express').Router();
const auth = require('../middleware/auth.middleware');
const controller = require('../controllers/expense.controller');

router.use(auth);

router.get('/', controller.list);
router.post('/', controller.create);
router.get('/summary', controller.summary);
router.get('/export/excel', controller.exportExcel);

router.get('/:id', controller.get);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
