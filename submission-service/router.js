const express = require('express');
const mongoose = require('mongoose');
const Submission = mongoose.model('Submission');
const Target = mongoose.model('Target');
const _ = require('underscore');
const router = express.Router();
const multer = require('multer');
const upload = multer();
const FormData = require('form-data');

async function addSubmission(req, res) {
	const submission = new Submission({ targetId: req.params.targetId, image: req.body.file.originalname, createdByUser: req.body.user.email });
	let isSavedSuccesfully = false;

	await submission.save()
		.then(savedSubmission => {
			isSavedSuccesfully = (savedSubmission == submission);

			if (!isSavedSuccesfully)
				throw Error("Submission saved, but in an unexpected way: " + savedSubmission);
		}).catch(err => {
			console.error(err);
			res.status(400).send("Error 400: Model validation failed!");
		});

	await fetch("/similarity", {
		body: {
			targetId: submission.targetId,
			entryImage: submission.image
		},
		method: "POST",
		mode: "same-origin"
	}).then(similarityResponse => {
		submission.score = similarityResponse.score;
		submission.save().then(savedSubmission => {
			console.log("Submission saved succesfully, with similarity score.");
			res.status(201).json(savedSubmission);
		});
	}).catch(err => {
		console.error(err);
		res.status(500).send("Error 500: Similarity request failed!");
	});
}

async function deleteSubmission(req, res) {
	await Submission.findById(req.params.submissionId)
		.then(submission => {
			if (req.body.user.email == submission.createdByUser || req.body.user.isAdmin) {
				submission.remove().then(function () {
					res.status(201);
					res.send("Data deleted");
				}).catch(err => {
					console.log(err);
					res.status(400);
					res.send("Removing submission failed.")
				});
			} else {
				res.status(403);
				res.send("Forbidden");
			}
		}).catch(e => {
			res.status(400);
			res.send("BadRequest - Submission not found");
			console.log(e)
			console.log("Submission not found")
		});
}

function targetEqualsEntryImage(targetBase64, entryBase64) {
	return (targetBase64 === entryBase64);
}

/*
	Verwachte body:
	{
		targetId: Number,
		entryImage: String
	}
*/
router.post('/similarity', async (req, res) => {
	let score = 0;

	let target = await Target.findById(req.body.targetId)
	if (!target) {
		res.json({ service: 'SubmissionService', validationError: `Target with id:${req.body.targetId} could not be found.` })
		return;
	}
	if (targetEqualsEntryImage(target.imageBase64, req.body.entryImage)) {
		res.json({ service: 'SubmissionService', validationError: `Target image cannot be exactly the same as entry image.` })
		return;
	}

	let form = new FormData();
	form.append('image_base64', target.imageBase64)
	form.append('image2_base64', req.body.entryImage)

	let config = {
		method: 'post',
		maxBodyLength: Infinity,
		url: `${process.env.IMAGGA_ENDPOINT}/v2/images-similarity/categories/general_v3`,
		headers: {
			'Authorization': 'Basic ' + process.env.IMAGGA_AUTH,
			...form.getHeaders()
		},
		data: form
	};

	await axios.request(config)
		.then((response) => {
			score = Math.round(-100 * (response.data.result.distance - 10)) / 100
			res.json({ score: score });
		})
		.catch((error) => {
			res.json({ service: 'SubmissionService', error: 'Something went wrong, please try again.' })
		});
})

router.route('/targets/:targetId/submissions/:submissionId').delete(deleteSubmission)
router.route('/targets/:targetId/submissions').post(upload.single('image'), addSubmission);

module.exports = router;
