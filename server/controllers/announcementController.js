const Announcement = require('../models/Announcement');

// @desc    Get all announcements (optionally filtered by campus)
// @route   GET /api/announcements?campus=campusId
// @access  Public
const getAnnouncements = async (req, res) => {
    try {
        const { campus } = req.query;
        
        // Build query filter
        const filter = {};
        if (campus) {
            // Filter by campus if provided
            filter.campus = campus;
        }
        
        const announcements = await Announcement.find(filter).sort({ date: -1 });
        res.json(announcements);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create announcement
// @route   POST /api/announcements
// @access  Private (Admin only in production)
const createAnnouncement = async (req, res) => {
    try {
        const { title, description, category, priority } = req.body;

        const announcement = await Announcement.create({
            title,
            description,
            category,
            priority,
        });

        res.status(201).json(announcement);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update announcement
// @route   PUT /api/announcements/:id
// @access  Private (Admin only in production)
const updateAnnouncement = async (req, res) => {
    try {
        const announcement = await Announcement.findById(req.params.id);

        if (!announcement) {
            return res.status(404).json({ message: 'Announcement not found' });
        }

        const updatedAnnouncement = await Announcement.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedAnnouncement);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete announcement
// @route   DELETE /api/announcements/:id
// @access  Private (Admin only in production)
const deleteAnnouncement = async (req, res) => {
    try {
        const announcement = await Announcement.findById(req.params.id);

        if (!announcement) {
            return res.status(404).json({ message: 'Announcement not found' });
        }

        await announcement.deleteOne();

        res.json({ message: 'Announcement removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAnnouncements,
    createAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
};
