const Target = require('../models/target');
const FormData = require('form-data');

async function checkSimilarity(targetId, entryImage) {
    let score = 0;

    const target = await Target.findById(targetId);
    if (!target) {
        throw Error(`Target with id:${targetId} could not be found.`);
    }
    if (target.imageBase64 === entryImage) {
        throw Error(`Target image cannot be exactly the same as entry image.`);
    }

    let form = new FormData();
    form.append('image_base64', target.imageBase64);
    form.append('image2_base64', entryImage);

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
            score = Math.round(-100 * (response.data.result.distance - 10)) / 100;
            return score;
        })
        .catch((error) => {
            throw Error(error);
        });
}

module.exports = checkSimilarity;
