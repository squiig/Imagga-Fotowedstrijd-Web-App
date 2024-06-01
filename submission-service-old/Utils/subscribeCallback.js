const mongoose = require('mongoose');
const Target = mongoose.model('Target');

async function createTarget(content) {
  const exists = await Target.countDocuments({ _id: content._id }) == 0;
  if (exists)
    await Target.create(content);
}

async function deleteTarget(targetId) {
  await Target.findByIdAndRemove(targetId);
  await Target.deleteMany({ targetId: targetId });
}

module.exports = {
  createTarget: createTarget,
  deleteTarget: deleteTarget,
}
