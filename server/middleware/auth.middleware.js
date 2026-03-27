const jwt = require('jsonwebtoken')

const User = require('../models/user.model')

async function protect(req, res, next) {
	try {
		const authHeader = req.headers.authorization
		if (!authHeader || !authHeader.startsWith('Bearer ')) {
			return res.status(401).json({ message: 'Not authorized' })
		}

		const token = authHeader.split(' ')[1]
		const secret = process.env.JWT_SECRET
		if (!secret) {
			return res.status(500).json({ message: 'Server misconfigured' })
		}

		const decoded = jwt.verify(token, secret)
		if (!decoded || typeof decoded !== 'object' || !decoded.id) {
			return res.status(401).json({ message: 'Not authorized' })
		}

		const user = await User.findById(decoded.id)
		if (!user) {
			return res.status(401).json({ message: 'Not authorized' })
		}

		req.user = user
		return next()
	} catch (error) {
		return res.status(401).json({ message: 'Not authorized' })
	}
}

module.exports = { protect }
