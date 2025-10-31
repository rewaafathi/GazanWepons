const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Register Route
router.post('/register', async (req, res) => {
    console.log('📥 Registration request received');
    console.log('Request body:', req.body);
    
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ 
                error: 'All fields are required',
                received: { username, email, password: password ? '***' : 'missing' }
            });
        }

        const existingUser = await User.findOne({ 
            $or: [{ email }, { username }] 
        });

        if (existingUser) {
            return res.status(400).json({ 
                error: 'User already exists with this email or username' 
            });
        }

        const user = new User({
            username,
            email,
            password
        });

        console.log('💾 Attempting to save user...');
        const savedUser = await user.save();
        console.log('✅ User saved successfully:', savedUser._id);

        res.status(201).json({ 
            message: 'User registered successfully',
            userId: savedUser._id,
            username: savedUser.username,
            email: savedUser.email
        });

    } catch (error) {
        console.error('❌ Registration error:', error);
        res.status(500).json({ 
            error: 'Failed to register user',
            details: error.message,
            validationErrors: error.errors
        });
    }
});

// Login Route
router.post('/login', async (req, res) => {
    console.log('🔑 Login request received');
    
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        const token = jwt.sign(
            { userId: user._id, email: user.email, role: user.role },
            process.env.JWT_SECRET || 'your-secret-key-change-this-in-production',
            { expiresIn: '24h' }
        );

        console.log('✅ Login successful for:', user.email);

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error('❌ Login error:', error);
        res.status(500).json({ 
            error: 'Login failed',
            details: error.message 
        });
    }
});

// Get all users
router.get('/', async (req, res) => {
    try {
        const users = await User.find().select('-password');
        console.log(`📋 Found ${users.length} users`);
        res.json(users);
    } catch (error) {
        console.error('❌ Error fetching users:', error);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
