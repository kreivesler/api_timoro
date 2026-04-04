const { suggestCvImprovements } = require('../../services/ai/gemini.service')

module.exports = async (req, res, next) => {
    try {
        const { jobId } = req.params
        const userId = req.user.id

        // Pode demorar alguns segundos, então apenas aguardamos a resposta da SDK.
        const tips = await suggestCvImprovements(userId, jobId)

        return res.status(200).json(tips)

    } catch(err) {
        next(err)
    }
}
