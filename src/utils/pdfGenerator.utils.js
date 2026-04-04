const PDFDocument = require('pdfkit');

function buildPDF(cvData, res) {
    const doc = new PDFDocument({ margin: 50, size: 'A4' });

    // Pipe its output securely to the Express response
    doc.pipe(res);

    // Cores e Estilos
    const primaryColor = '#1c2833';
    const secondaryColor = '#566573';
    const accentColor = '#2471a3'; 

    // Header: Nome
    doc.font('Helvetica-Bold').fontSize(24).fillColor(primaryColor).text(cvData.User?.name || 'Candidato Desconhecido', { align: 'center' });
    doc.moveDown(0.3);

    // Contato e Local
    doc.font('Helvetica').fontSize(11).fillColor(secondaryColor);
    const email = cvData.User?.email || '';
    const phone = cvData.User?.phone_number || '';
    doc.text(`${email} ${phone ? ' | ' + phone : ''}`, { align: 'center' });
    doc.text(`${cvData.city} - ${cvData.state}`, { align: 'center' });
    
    doc.moveDown(1.5);

    // Resumo
    doc.font('Helvetica-Bold').fontSize(14).fillColor(accentColor).text('RESUMO PROFISSIONAL');
    doc.moveDown(0.3);
    doc.rect(50, doc.y, 495, 1).fill(accentColor); // linha horizontal styling
    doc.moveDown(0.5);
    
    doc.font('Helvetica').fontSize(11).fillColor('#333333').text(cvData.summary || 'Não informado', { align: 'justify' });
    doc.moveDown(1.5);

    // Formação
    doc.font('Helvetica-Bold').fontSize(14).fillColor(accentColor).text('FORMAÇÃO E OBJETIVO');
    doc.moveDown(0.3);
    doc.rect(50, doc.y, 495, 1).fill(accentColor); 
    doc.moveDown(0.5);

    doc.font('Helvetica').fontSize(11).fillColor('#333333')
       .text(`Grau de Escolaridade: `, { continued: true })
       .font('Helvetica-Bold')
       .text(`${cvData.education_level?.toUpperCase() || 'N/A'}`);
       
    doc.font('Helvetica').text(`Modalidade de Atuação: `, { continued: true })
       .font('Helvetica-Bold')
       .text(`${cvData.work_mode?.toUpperCase()}`);
    doc.moveDown(1.5);

    // Experiências
    doc.font('Helvetica-Bold').fontSize(14).fillColor(accentColor).text('EXPERIÊNCIA PROFISSIONAL');
    doc.moveDown(0.3);
    doc.rect(50, doc.y, 495, 1).fill(accentColor); 
    doc.moveDown(0.5);
    
    if (cvData.Experiences && cvData.Experiences.length > 0) {
        cvData.Experiences.forEach(exp => {
            doc.font('Helvetica-Bold').fontSize(12).fillColor(primaryColor).text(exp.role || 'Cargo');
            
            const start = new Date(exp.start_date).toLocaleDateString('pt-BR');
            const end = exp.end_date ? new Date(exp.end_date).toLocaleDateString('pt-BR') : 'Tempo Atual';
            
            doc.font('Helvetica-Oblique').fontSize(10).fillColor(secondaryColor).text(`${exp.company} | ${start} — ${end}`);
            doc.moveDown(0.2);
            doc.font('Helvetica').fontSize(11).fillColor('#333333').text(exp.description || '', { align: 'justify' });
            doc.moveDown(0.8);
        });
    } else {
        doc.font('Helvetica').fontSize(11).fillColor('#333333').text('Nenhuma experiência registrada.');
        doc.moveDown(1);
    }

    // Skills
    doc.font('Helvetica-Bold').fontSize(14).fillColor(accentColor).text('HABILIDADES (SKILLS)');
    doc.moveDown(0.3);
    doc.rect(50, doc.y, 495, 1).fill(accentColor); 
    doc.moveDown(0.5);
    
    if (cvData.CvSkills && cvData.CvSkills.length > 0) {
        const skillsString = cvData.CvSkills.map(sk => sk.Skill?.name || 'Skill').join('  •  ');
        doc.font('Helvetica').fontSize(11).fillColor('#333333').text(skillsString);
    } else {
        doc.font('Helvetica').fontSize(11).fillColor('#333333').text('Nenhuma habilidade técnica declarada.');
    }

    // Fechar e enviar stream
    doc.end();
}

module.exports = { buildPDF };
