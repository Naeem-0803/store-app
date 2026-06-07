const express = require('express');
const router = express.Router();

const { authenticate, authorize } = require('../middleware/auth');
const { validateSignup, validateUserCreate, validateStoreCreate } = require('../middleware/validate');

const authController = require('../controllers/authController');
const adminController = require('../controllers/adminController');
const storeController = require('../controllers/storeController');
const ownerController = require('../controllers/ownerController');

// ── Auth ──────────────────────────────────────────────────
router.post('/auth/signup', validateSignup, authController.signup);
router.post('/auth/login', authController.login);
router.put('/auth/password', authenticate, authController.updatePassword);

// ── Admin ─────────────────────────────────────────────────
router.get('/admin/stats', authenticate, authorize('admin'), adminController.getStats);
router.get('/admin/users', authenticate, authorize('admin'), adminController.getUsers);
router.get('/admin/users/:id', authenticate, authorize('admin'), adminController.getUserById);
router.post('/admin/users', authenticate, authorize('admin'), validateUserCreate, adminController.createUser);
router.get('/admin/stores', authenticate, authorize('admin'), adminController.getStores);
router.post('/admin/stores', authenticate, authorize('admin'), validateStoreCreate, adminController.createStore);

// ── Normal User ───────────────────────────────────────────
router.get('/stores', authenticate, authorize('user'), storeController.getStores);
router.post('/stores/:storeId/ratings', authenticate, authorize('user'), storeController.submitRating);
router.put('/stores/:storeId/ratings', authenticate, authorize('user'), storeController.updateRating);

// ── Store Owner ───────────────────────────────────────────
router.get('/owner/dashboard', authenticate, authorize('owner'), ownerController.getOwnerDashboard);

module.exports = router;
