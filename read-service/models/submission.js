const mongoose = require('mongoose')
const path = require('node:path');

var submissionSchema = new mongoose.Schema({
	createdByUser: { type: String, required: true },
	image: { type: String, required: true },
	targetId: { type: mongoose.Schema.Types.ObjectId, required: true },
	score: { type: Number, required: false }
});

submissionSchema.path('image').validate(function (image) {
	const ext = path.extname(image);

	if (ext !== '.png' && ext !== '.jpg' && ext !== '.jpeg') {
		return false;
	}

	const fileSize = image.length;
	return (fileSize < 1000000);
},
	'Image error: invalid format or size');

module.exports = mongoose.model('Submission', submissionSchema);
