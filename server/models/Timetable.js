const mongoose = require('mongoose');

const timetableSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    day: {
        type: String,
        required: true,
        enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    },
    subjects: [
        {
            name: {
                type: String,
                required: true,
            },
            time: {
                type: String,
                required: true,
            },
            room: {
                type: String,
                default: '',
            },
            professor: {
                type: String,
                default: '',
            },
            color: {
                type: String,
                default: '#6B46C1',
            },
        },
    ],
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Timetable', timetableSchema);
