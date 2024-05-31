const Target = require('../models/target');
const axios = require('axios')

async function checkSimilarity(targetId, entryImage) {
    let score = 0;

    const target = await Target.findById(targetId);
    if (!target) {
        throw Error(`Target with id:${targetId} could not be found.`);
    }
    if (target.imageBase64 === entryImage) {
        throw Error(`Target image cannot be exactly the same as entry image.`);
    }


    // let form = new FormData();
    // form.append('image_base64', target.imageBase64)
    // form.append('image2_base64', entryImage)

    // let config = {
    //     method: 'post',
    //     maxBodyLength: Infinity,
    //     url: 'https://api.imagga.com/v2/images-similarity/categories/general_v3',
    //     headers: {
    //         'Authorization': 'Basic ' + process.env.IMAGGA_AUTH,
    //     },
    //     data: form
    // };

    // await axios.request(config)
    //     .then((response) => {
    //         console.log("respone: " + response.data)
    //         score = Math.round(-100 * (response.data.result.distance - 10)) / 100;
    //         console.log("score: " + score)
    //         return score;
    //     })
    //     .catch((error) => {
    //         throw Error(error);
    //     });






    const uploadUrl = `${process.env.IMAGGA_ENDPOINT}/v2/uploads`
    
    let form = new FormData();
    form.append('image_base64', target.imageBase64)
    
    let targetConfig = {
        method: 'post',
        maxBodyLength: Infinity,
        url: uploadUrl,
        headers: {
            'Authorization': 'Basic ' + process.env.IMAGGA_AUTH
        },
        data: form
    };

    form = new FormData();
    form.append('image_base64', entryImage)

    let entryConfig = {
        method: 'post',
        maxBodyLength: Infinity,
        url: uploadUrl,
        headers: {
            'Authorization': 'Basic ' + process.env.IMAGGA_AUTH
        },
        data: form
    };


    const [firstResponse, secondResponse] = await Promise.all([
        axios.request(targetConfig),
        axios.request(entryConfig)
      ]);
    
    if(firstResponse.data.status.type == "succes"){

        
    }
    console.log("firstResponse: " + JSON.stringify(firstResponse.data))

    if(secondResponse.data.status.type == "succes"){
        
        
    }
    console.log("secondResponse: " + JSON.stringify(secondResponse.data))

    const compareUrl = `${process.env.IMAGGA_ENDPOINT}/v2/images-similarity/categories/general_v3?image_upload_id=${firstResponse.data.result.upload_id}&image2_upload_id=${firstResponse.data.result.upload_id}`;
    console.log(compareUrl)
    config = {
        method: 'get',
        url: compareUrl,
        // headers: {
        //     'Authorization': 'Basic ' + process.env.IMAGGA_AUTH
        // },
        data : {username: "acc_58905f59a7ab950" , password: "f87b5df804c244181167631ac6a3ec5a" }

    };



    await axios.request(config)
        .then((response) => {
            console.log("respone: " + response.data)
            score = Math.round(-100 * (response.data.result.distance - 10)) / 100;
            console.log("score: " + score)
            return score;
        })
        .catch((error) => {
            throw Error(error);
        });
}

module.exports = checkSimilarity;
