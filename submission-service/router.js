const express = require('express');
var _ = require('underscore');
const router = express.Router();
var multer = require('multer');
var upload = multer();

async function addSubmission(req, res) {
    var submission = new Submission({ targetId: req.params.targetId, image: req.body.file.originalname, createdByUser: req.body.user.email });
    await submission.save()
		.then(savedSubmission => {
            res.status(201);
            res.json(savedSubmission);
        }).catch(err => {
            console.log(err);
            res.status(400);
            res.send("Model validation failed.")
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
            console.log("Forbidden, cannot delete someone elses Submission")
            res.status(403);
            res.send("Forbidden");
        }
    }).catch(e => {
        res.status(400);
        res.send("BadRequest - Submission with this Id not found");
        console.log(e)
        console.log("Submission with this Id Not found")
    });

}

router.route('/targets/:targetId/submissions/:submissionId').delete(deleteSubmission)
router.route('/targets/:targetId/submissions').post(upload.single('image'), addSubmission);

module.exports = router;
