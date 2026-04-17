import  config from './config.js'

export async function getAllCourses() {
    const URL = config.BASE_URL + '/courses'
    const response = await axios.get(URL)
    return response.data
}