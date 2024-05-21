const mongoose = require('mongoose')
const User = mongoose.model('User')

async function createUser(content) {
    if (await User.countDocuments({ _id: content._id }) == 0)
        await User.create(content);
}

async function deleteUser(userId) {
    await User.findByIdAndRemove(userId)
    await User.deleteMany({ userId: userId })
}


module.exports = {
    createUser: createUser,
    deleteUser: deleteUser,
} 