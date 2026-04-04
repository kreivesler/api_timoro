const { suggestCvImprovements } = require('../../services/ai/gemini.service')
const db = require('../../models')
const AppError = require('../../utils/error.utils')

module.exports = async (req, res, next) => {
    try {
        const { jobId } = req.params
        const userId = req.user.id

        const user = await db.User.findByPk(userId)

        if (!user.is_premium) {
            throw new AppError('Assinatura Premium necessária para acessar o Mentor I.A.', 403)
        }

        const today = new Date().toISOString().split('T')[0]
        
        if (user.last_ai_usage_date === today) {
            if (user.ai_daily_usage >= 20) {
                throw new AppError('Limite diário de uso excedido. Tente novamente amanhã!', 429)
            }
            await user.increment('ai_daily_usage')
        } else {
            await user.update({
                last_ai_usage_date: today,
                ai_daily_usage: 1
            })
        }

        // Pode demorar alguns segundos, então apenas aguardamos a resposta da SDK.
        const tips = await suggestCvImprovements(userId, jobId)

        return res.status(200).json(tips)

    } catch(err) {
        next(err)
    }
}
