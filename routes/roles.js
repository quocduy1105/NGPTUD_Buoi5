const express = require('express');
const router = express.Router();
const Role = require('../schemas/roles'); 
const User = require('../schemas/users'); // Kéo schema User vào để làm Yêu cầu 4

// Create Role (POST /api/v1/roles)
router.post('/', async (req, res) => {
    try {
        const role = await Role.create(req.body);
        res.status(201).json(role);
    } catch (err) { res.status(400).json({ error: err.message }); }
});

// Get All Roles (GET /api/v1/roles)
router.get('/', async (req, res) => {
    try {
        const roles = await Role.find({ isDeleted: false });
        res.status(200).json(roles);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Get Role by ID (GET /api/v1/roles/:id)
router.get('/:id', async (req, res) => {
    try {
        const role = await Role.findOne({ _id: req.params.id, isDeleted: false });
        if (!role) return res.status(404).json({ message: "Role không tồn tại" });
        res.status(200).json(role);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Update Role (PUT /api/v1/roles/:id)
router.put('/:id', async (req, res) => {
    try {
        const role = await Role.findOneAndUpdate({ _id: req.params.id, isDeleted: false }, req.body, { new: true });
        res.status(200).json(role);
    } catch (err) { res.status(400).json({ error: err.message }); }
});

// Delete Role (DELETE /api/v1/roles/:id)
router.delete('/:id', async (req, res) => {
    try {
        await Role.findByIdAndUpdate(req.params.id, { isDeleted: true });
        res.status(200).json({ message: "Đã xoá mềm Role" });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// YÊU CẦU 4: GET ALL USERS THEO ROLE ID (GET /api/v1/roles/:id/users)
router.get('/:id/users', async (req, res) => {
    try {
        const users = await User.find({ role: req.params.id, isDeleted: false });
        res.status(200).json(users);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;