const Timetable = require('../models/Timetable');

// @desc    Get user's timetable
// @route   GET /api/timetable
// @access  Private
const getTimetable = async (req, res) => {
    try {
        const timetable = await Timetable.find({ userId: req.user._id });
        res.json(timetable);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create timetable entry
// @route   POST /api/timetable
// @access  Private
const createTimetable = async (req, res) => {
    try {
        const { day, subjects } = req.body;

        const timetable = await Timetable.create({
            userId: req.user._id,
            day,
            subjects,
        });

        res.status(201).json(timetable);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update timetable entry
// @route   PUT /api/timetable/:id
// @access  Private
const updateTimetable = async (req, res) => {
    try {
        const timetable = await Timetable.findById(req.params.id);

        if (!timetable) {
            return res.status(404).json({ message: 'Timetable not found' });
        }

        // Check user owns timetable
        if (timetable.userId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const updatedTimetable = await Timetable.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedTimetable);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete timetable entry
// @route   DELETE /api/timetable/:id
// @access  Private
const deleteTimetable = async (req, res) => {
    try {
        const timetable = await Timetable.findById(req.params.id);

        if (!timetable) {
            return res.status(404).json({ message: 'Timetable not found' });
        }

        // Check user owns timetable
        if (timetable.userId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        await timetable.deleteOne();

        res.json({ message: 'Timetable removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getTimetable,
    createTimetable,
    updateTimetable,
    deleteTimetable,
};
