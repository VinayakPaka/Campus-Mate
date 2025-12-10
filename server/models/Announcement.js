const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title'],
    },
    description: {
        type: String,
        required: [true, 'Please add a description'],
    },
    category: {
        type: String,
        enum: ['Academic', 'Event', 'Alert', 'News'],
        default: 'News',
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high'],
        default: 'medium',
    },
    campus: {
        type: String,
        required: false, // Optional - if not provided, announcement is for all campuses
    },
    icon: {
        type: String,
        default: '📢',
    },
    link: {
        type: String,
        required: false,
    },
    isImportant: {
        type: Boolean,
        default: false,
    },
    date: {
        type: Date,
        default: Date.now,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Announcement', announcementSchema);
