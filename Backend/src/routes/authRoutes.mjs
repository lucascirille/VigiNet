// src/routes/authRoutes.mjs
import express from 'express';
import { login, validateToken, logout, unregisterPushToken, validateInvitationCode } from '../controllers/authController.mjs';
import { authenticateToken } from '../middleware/authMiddleware.mjs';

const router = express.Router();

router.post('/login', login);
router.post('/unregister-push', unregisterPushToken);
router.post('/logout', authenticateToken, logout);
router.post('/validate-token', validateToken);
router.post('/validate-code', validateInvitationCode);


router.get('/protected-route', authenticateToken, (req, res) => {
	res.status(200).json({ message: 'Acceso concedido', userId: req.userId });
});

export default router;
