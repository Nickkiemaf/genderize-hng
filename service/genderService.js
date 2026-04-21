
const axios = require("axios")

exports.predictGender = async (name) => {
  const response = await axios.get(`https://api.genderize.io?name=${name}`)
  return response.data
}