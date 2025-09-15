const router = require('express').Router();
const ctrl = require('../controllers/polizas.controller');

router.post('/',   ctrl.create);
router.get('/',    ctrl.findAll);
router.get('/:id', ctrl.findOne);
router.put('/:id', ctrl.updateById);
router.delete('/:id', ctrl.deleteById);

router.delete('/', ctrl.deleteMany); 
router.post('/bulk', ctrl.createMany); 
module.exports = router;
