const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
	createdByUser: { type: String, required: true },
	image: { type: String, required: true },
	targetId: { type: String, required: true },
	score: { type: Number, required: false }
});

const Submission = mongoose.model('Submission', submissionSchema);

module.exports = Submission;
