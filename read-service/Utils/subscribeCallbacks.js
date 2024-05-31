const mongoose = require('mongoose')
const Target = mongoose.model('Target')
const Submission = mongoose.model('Submission')


async function createTarget(content) {
    console.log(content)
    if (await Target.countDocuments({ id: content.id }) == 0)
        await Target.create(content.target);
}

async function deleteTarget(targetId) {
    await Target.deleteOne({ id: targetId })
}

async function createSubmission(content) {
    if (await Submission.countDocuments({ _id: content._id }) == 0)
        await Submission.create(content);
}

async function deleteSubmission(submissionId) {
    await Submission.findByIdAndRemove(submissionId)
    await Submission.deleteMany({ submissionId: submissionId })
}



module.exports = {
    createTarget: createTarget,
    deleteTarget: deleteTarget,
    deleteSubmission: deleteSubmission,
    deleteSubmission: deleteSubmission,
} 