module.exports = {
  host: process.env.MAIL_HOST || 'smtp.umbler.com',
  port: process.env.MAIL_PORT || 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.MAIL_USER || 'contato@rileysolucoes.com.br',
    pass: process.env.MAIL_PASS // Require definition in .env
  },
  defaultFrom: '"Equipe Timoro Talent" <contato@rileysolucoes.com.br>'
}
