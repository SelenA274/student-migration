import nodemailer from "nodemailer"

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    secure: false,
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
})

const sendMigrationReport = async (report) => {
    const { total, updated, skipped, failed, duration, errors } = report
    const ok = failed === 0
    const status = ok ? 'הצליח' : ' עם שגיאות '

    const errorsHtml = errors.length
        ? `<h3 style= 'color:#E02424'>שגיאות:</h3>  
    <ul> ${errors.map(e => `<li>${sendMigrationReport.id}: ${e.message}</li>`).join('')} </ul>`
        : '<p style="color:#0E9F6E"> ללא שגיאות </p>'


    await transporter.sendMail({
        from: `'Migration Bot' <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_TO,
        subject: `${ok ? '✅' : '⚠️'} מיגרציה דוח — ${status}`,
        html: `
                <div style='font-family:Arial;max-width:600px;margin:auto'>
                <div style='background:#1A56DB;padding:20px;border-radius:8px 8px 0 0'>
                <h2 style='color:white;margin:0'>מיגרציה דוח MongoDB</h2>
                <p style='color:#BFDBFE'>${new Date().toLocaleString('he-IL')}</p>
                </div>
                <div style='background:#f9fafb;padding:20px;border:1px solid #e5e7eb'>
                <p><b>סטטוס:</b> ${status}</p>
                <p><b>מסמכים כ"סה:</b> ${total}</p>
                <p style='color:#0E9F6E'><b>עודכנו:</b> ${updated}</p>
                <p style='color:#6b7280'><b>דולגו:</b> ${skipped}</p>
                <p style='color:${failed > 0 ? '#E02424' : '#6b7280'}'>
                <b>נכשלו:</b> ${failed}</p>
                <p><b>ריצה זמן:</b> ${duration}</p> ${errorsHtml}
                </div>
                </div>`,
    })
    console.log('[Email] Report sent to:', process.env.EMAIL_TO)
}
export { sendMigrationReport }