const nodemailer = require('nodemailer');
const mailConfig = require('../config/mail.config');

const transporter = nodemailer.createTransport(mailConfig);

const sendEmail = async ({ to, subject, html }) => {
  try {
    const rawInfo = await transporter.sendMail({
      from: mailConfig.defaultFrom,
      to,
      subject,
      html
    });
    console.log(`[MailService] Email successfully sent to ${to} | ID: ${rawInfo.messageId}`);
    return true;
  } catch (error) {
    console.error(`[MailService] Failed to send email to ${to}:`, error);
    throw new Error('Falha no envio de e-mail transacional.');
  }
};

/**
 * Envia o e-mail estilizado de Recuperação de Senha
 */
const sendResetPasswordEmail = async (to, userName, resetLink) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
      <div style="background-color: #0071e3; padding: 20px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px;">Timoro Talent</h1>
      </div>
      <div style="padding: 30px;">
        <h2 style="color: #0f172a; font-size: 20px;">Olá, ${userName}!</h2>
        <p style="font-size: 16px; line-height: 1.5; color: #475569;">
          Recebemos uma solicitação para redefinir a senha da sua conta empresarial ou perfil profissional na plataforma. 
          Se foi você quem fez a solicitação, clique no botão abaixo para criar uma nova senha com segurança.
        </p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${resetLink}" style="background-color: #0071e3; color: white; padding: 12px 24px; text-decoration: none; font-weight: bold; border-radius: 6px; display: inline-block;">
            Redefinir Minha Senha
          </a>
        </div>
        <p style="font-size: 14px; color: #64748b; margin-top: 30px;">
          Se você não solicitou isso, pode ignorar este e-mail tranquilamente. O link expira em 15 minutos para sua segurança.
        </p>
      </div>
      <div style="background-color: #f8fafc; padding: 15px; text-align: center; border-top: 1px solid #e2e8f0;">
        <p style="font-size: 12px; color: #94a3b8; margin: 0;">
          © ${new Date().getFullYear()} Timoro Talent. Todos os direitos reservados.
        </p>
      </div>
    </div>
  `;
  return sendEmail({ to, subject: 'Redefinição de Senha - Timoro Talent', html });
};

/**
 * Envia o e-mail de Novo Convite para Entrevista/Vaga
 */
const sendJobInterviewEmail = async (to, candidateName, companyName, jobTitle) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
      <div style="background-color: #0071e3; padding: 20px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px;">Boas Notícias!</h1>
      </div>
      <div style="padding: 30px;">
        <h2 style="color: #0f172a; font-size: 20px;">Parabéns, ${candidateName}!</h2>
        <p style="font-size: 16px; line-height: 1.5; color: #475569;">
          A empresa <strong>${companyName}</strong> demonstrou alto interesse no seu currículo para a vaga de <strong>${jobTitle}</strong>.
        </p>
        <p style="font-size: 16px; line-height: 1.5; color: #475569;">
          Acesse a plataforma o mais rápido possível para confirmar sua disponibilidade ou para acessar a sala de entrevista virtual.
        </p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="https://timoro.com.br/login" style="background-color: #10b981; color: white; padding: 12px 24px; text-decoration: none; font-weight: bold; border-radius: 6px; display: inline-block;">
            Acessar Minha Conta
          </a>
        </div>
      </div>
    </div>
  `;
  return sendEmail({ to, subject: `Convite de Entrevista: ${companyName}`, html });
};

module.exports = {
  transporter,
  sendEmail,
  sendResetPasswordEmail,
  sendJobInterviewEmail
};
