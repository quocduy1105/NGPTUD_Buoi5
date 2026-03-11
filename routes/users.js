const express = require('express');
const router = express.Router();
const User = require('../schemas/users'); 

// Create User (POST /api/v1/users)
router.post('/', async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.status(201).json(user);
    } catch (err) { res.status(400).json({ error: err.message }); }
});

// Get All Users có query username (GET /api/v1/users?username=xyz)
router.get('/', async (req, res) => {
    try {
        const { username } = req.query;
        let query = { isDeleted: false };
        if (username) {
            query.username = { $regex: username, $options: 'i' }; 
        }
        const users = await User.find(query).populate('role');
        res.status(200).json(users);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Get User by ID (GET /api/v1/users/:id)
router.get('/:id', async (req, res) => {
    try {
        const user = await User.findOne({ _id: req.params.id, isDeleted: false }).populate('role');
        if (!user) return res.status(404).json({ message: "User không tồn tại" });
        res.status(200).json(user);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Update User (PUT /api/v1/users/:id)
router.put('/:id', async (req, res) => {
    try {
        const user = await User.findOneAndUpdate({ _id: req.params.id, isDeleted: false }, req.body, { new: true });
        res.status(200).json(user);
    } catch (err) { res.status(400).json({ error: err.message }); }
});

// Delete User (DELETE /api/v1/users/:id)
router.delete('/:id', async (req, res) => {
    try {
        await User.findByIdAndUpdate(req.params.id, { isDeleted: true });
        res.status(200).json({ message: "Đã xoá mềm User" });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// YÊU CẦU 2: ENABLE USER (POST /api/v1/users/enable)
router.post('/enable', async (req, res) => {
    try {
        const { email, username } = req.body;
        const user = await User.findOneAndUpdate(
            { email, username, isDeleted: false },
            { status: true },
            { new: true }
        );
        if (!user) return res.status(404).json({ message: "Sai thông tin email hoặc username" });
        res.status(200).json({ message: "Đã bật trạng thái User", user });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// YÊU CẦU 3: DISABLE USER (POST /api/v1/users/disable)
router.post('/disable', async (req, res) => {
    try {
        const { email, username } = req.body;
        const user = await User.findOneAndUpdate(
            { email, username, isDeleted: false },
            { status: false },
            { new: true }
        );
        if (!user) return res.status(404).json({ message: "Sai thông tin email hoặc username" });
        res.status(200).json({ message: "Đã tắt trạng thái User", user });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;