const { GoogleGenAI } = require('@google/genai')
const db = require('../../models')

let ai = null
try {
    if (process.env.GEMINI_API_KEY) {
        ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
    }
} catch (e) {
    console.error("Failed to initialize Google GenAI SDK", e)
}

exports.analyzeApplication = async (applicationId) => {
    try {
        if (!ai) throw new Error("AI Credentials not configured")

        const application = await db.Application.findByPk(applicationId, {
            include: [{ model: db.Job }]
        })

        if (!application || !application.Job) {
            return false 
        }

        const job = application.Job
        
        // Fetch CV directly to avoid association missing from User model
        const cv = await db.Cv.findOne({ where: { user_id: application.user_id } })

        if (!cv) {
            // Se o candidato se inscreveu sem CV, salva o score vazio.
            await application.update({ ai_score: 0, ai_reason: "Candidato sem currículo cadastrado na plataforma." })
            return true
        }

        const prompt = `Você é um robô sênior de triagem de RH.
VAGA: Título: ${job.title}, Descrição: ${job.description}, Requisitos: ${job.requirements}
CANDIDATO: Resumo: ${cv.summary}, Educação: ${cv.education_level}, Trabalho em: ${cv.work_mode}.

Sua função é gerar um JSON OBRIGATÓRIO neste exato formato e NENHUM texto fora do JSON:
{
  "score_match": <numero_inteiro_0_a_100>,
  "reason": "<uma frase curta justificando o score para a empresa>"
}`

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json"
            }
        })

        const aiData = JSON.parse(response.text())

        await application.update({
            ai_score: aiData.score_match || 0,
            ai_reason: aiData.reason || "Análise concluída pelo provedor de inteligência."
        })

        return true

    } catch (err) {
        console.error("[AI Triagem] Fallback triggered. Erro na comunicação com API Google:", err.message)
        
        if (applicationId) {
             try {
                await db.Application.update({
                    ai_score: null,
                    ai_reason: "Sistema de I.A temporariamente indisponível. Triagem não realizada."
                }, { where: { id: applicationId } })
             } catch (dbErr) { 
                console.error("Database failed in AI fallback", dbErr) 
             }
        }
        return false
    }
}

exports.suggestCvImprovements = async (userId, jobId) => {
    try {
        if (!ai) throw new Error("AI Credentials not configured")

        const cv = await db.Cv.findOne({ where: { user_id: userId } })
        const job = await db.Job.findByPk(jobId)

        if (!cv) return { missing_keywords: [], improvements_tips: ["Cadastre seu currículo primeiro para receber dicas!"] }
        if (!job) return { error: "Vaga não encontrada." }

        const prompt = `Você é um consultor de RH especializado em recolocação.
VAGA-ALVO ONDE O CANDIDATO QUER ENTRAR: ${job.title} - ${job.description} (Requisitos: ${job.requirements})
CURRÍCULO ATUAL DO CANDIDATO: ${cv.summary} - Nível: ${cv.education_level}

Ele quer melhorar o currículo para passar nessa vaga.
Retorne EXATAMENTE UM JSON:
{
  "missing_keywords": ["palavra-técnica-1", "tecnologia-x"],
  "improvements_tips": ["Melhore a apresentação do seu resumo em relação a Y", "Adicione a skill X"]
}`

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json"
            }
        })

        const aiData = JSON.parse(response.text())
        return aiData

    } catch (err) {
        console.error("[AI CV Tips] Erro de comunicação com o provedor:", err.message)
        return {
            missing_keywords: [],
            improvements_tips: ["O serviço de dicas por inteligência artificial está indisponível neste exato momento por falha corporativa. Tente de novo em alguns minutos."]
        }
    }
}

exports.validateKYCIdentity = async (documentBuffer, docMimeType, selfieBuffer, selfieMimeType) => {
    try {
        if (!ai) throw new Error("AI Credentials not configured")

        const prompt = `Você é um rigoroso agente de segurança contra fraudes (KYC Brasileiro).
Analise as duas imagens fornecidas (Selfie do candidato na webcam e a foto de um Documento Oficial - CNH ou Novo RG/CIN):
1. Verifique rigorosamente se a foto do documento apresenta sinais de manipulação, sobreposição digital, recortes de photoshop no rosto ou fontes de texto claramente fraudadas.
2. Compare os traços faciais da Selfie com o rosto impresso no documento. Eles pertencem à mesma pessoa biológica?
3. Extraia o CPF do documento (apenas os números).
4. Extraia a Data de Nascimento do documento no formato YYYY-MM-DD.
5. Baseado na data, a pessoa tem 18 anos completos ou mais?

Responda EXATAMENTE neste template JSON:
{
  "is_frauded_or_manipulated": <true/false (true apenas se o doc parecer montagem flagrante)>,
  "face_match": <true/false>,
  "is_over_18": <true/false>,
  "cpf": "<string ou null>",
  "birth_date": "<YYYY-MM-DD ou null>",
  "reason": "<relato muito curto justificando reprovação ou aprovação>"
}`

        const docPart = {
            inlineData: {
                data: documentBuffer.toString("base64"),
                mimeType: docMimeType
            }
        };

        const selfiePart = {
            inlineData: {
                data: selfieBuffer.toString("base64"),
                mimeType: selfieMimeType
            }
        };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [prompt, docPart, selfiePart],
            config: {
                responseMimeType: "application/json"
            }
        });

        return JSON.parse(response.text());

    } catch (err) {
        console.error("[AI KYC] Error validating identity:", err.message);
        throw new Error("Não foi possível processar a validação facial no momento.");
    }
}

exports.validateCompanyCnpj = async (documentBuffer, docMimeType, companyCnpj) => {
    try {
        if (!ai) throw new Error("AI Credentials not configured")

        const prompt = `Você é um rigoroso auditor de Juntas Comerciais.
Avalie o documento anexo (que deve ser um Cartão CNPJ ou Contrato Social). Verifique as seguintes condições:
1. Verifique rigorosamente se a foto do documento apresenta sinais de manipulação, sobreposição de texto digital em fontes falsas.
2. O documento possui impresso o EXATO número de CNPJ: ${companyCnpj}?

Responda EXATAMENTE neste template JSON e nada mais:
{
  "is_frauded_or_manipulated": <true/false>,
  "cnpj_match": <true/false>,
  "reason": "<relato muito curto justificando se aprovou ou reprovou>"
}`

        const docPart = {
            inlineData: {
                data: documentBuffer.toString("base64"),
                mimeType: docMimeType
            }
        };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [prompt, docPart],
            config: {
                responseMimeType: "application/json"
            }
        });

        return JSON.parse(response.text());

    } catch (err) {
        console.error("[AI CNPJ KYC] Error validating CNPJ:", err.message);
        throw new Error("Não foi possível processar a validação do CNPJ no momento.");
    }
}
