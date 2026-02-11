const db = require('../../models')

module.exports = async function getExperiencesService(cvId) {
    const experiences = await db.Experience.findAll({
        where: { cv_id: cvId },
        attributes: [ { exclude: ['cv_id' ]} ]
    })

    if(experiences.length === 0) return []

    return experiences
}