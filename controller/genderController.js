
const genderService = require("../service/genderService")

exports.genderPrediction = async (req, res) => {
  // if (err)
  //   return res.status(502).json({
  //     "status": "error",
  //     "message": "Upstream or server failure"
  //   })


  try {
    const { name } = req.query

    if (!name) {
      return res.status(400).json({
        status: "error",
        message: "Bad Request: Missing or empty name parameter"
      })
    }

    if (typeof name !== "string") {
      return res.status(422).json({
        status: "error",
        message: "Unprocessable Entity: name is not a string"
      })
    }

    console.log("Name: ", name)
    const response = await genderService.predictGender(name)

    console.log("Response: ", response)
    if (response.gender === null || response.count === 0) {
      return res.status(400).json({
        status: "error",
        message: "No prediction available for the provided name"
      })
    }

    const { count, gender, probability } = response

    const sample_size = count

    const is_confident =
      probability >= 0.7 && sample_size >= 100 ? true : false;

    const processed_at = new Date().toISOString();

    return res.status(200).json({
      status: "success",
      data: {
        name: name,
        gender: gender,
        probability: probability,
        sample_size: sample_size,
        is_confident: is_confident,
        processed_at: processed_at,
      },
    }
    )



    // } catch (error) {
    //   console.log("Full error: ", error)
    //   console.log("Message: ", error.message)

    //   return res.status(502).json({
    //     status: "error",
    //     message: error.message
    //   })
    // }

  } catch (error) {
    return res.status(502).json({
      "status": "error",
      "message": "Upstream or server failure"
    })
  }
}