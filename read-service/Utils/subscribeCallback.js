const mongoose = require('mongoose')
const User = mongoose.model('User')
const Target = mongoose.model('Target')
const Submission = mongoose.model('Submission')

async function createUser(content) {
    if (await User.countDocuments({ _id: content._id }) == 0)
        await User.create(content);
}

async function deleteUser(userId) {
    await User.findByIdAndRemove(userId)
    await User.deleteMany({ userId: userId })
}

async function createTarget(content) {
    console.log(content)
    if (await Target.countDocuments({ _id: content._id }) == 0)
        await Target.create(content.target);
}

async function deleteTarget(targetId) {
    await Target.findByIdAndRemove(targetId)
    await Target.deleteMany({ targetId: targetId })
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
    createUser: createUser,
    deleteUser: deleteUser,
    createTarget: createTarget,
    deleteTarget: deleteTarget,
    deleteSubmission: deleteSubmission,
    deleteSubmission: deleteSubmission,
} 