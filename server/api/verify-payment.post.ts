import nodemailer from 'nodemailer'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  const config = useRuntimeConfig()

  try {
    const verify: any = await $fetch(
      `https://api.paystack.co/transaction/verify/${body.reference}`,
      {
        headers: {
          Authorization: `Bearer ${config.paystackSecret}`
        }
      }
    )

    if (
      !verify.status ||
      verify.data.status !== 'success'
    ) {
      return {
        success: false,
        message: 'Payment not verified'
      }
    }

    const paidEmail = verify.data.customer.email
    const paidAmount = verify.data.amount / 100

    const downloadLink =
      `${config.public.siteUrl}/downloads/from-chat-to-cash.pdf`

    const transporter = nodemailer.createTransport({
      host: config.smtpHost,
      port: Number(config.smtpPort),
      secure: Number(config.smtpPort) === 465,
      auth: {
        user: config.smtpUser,
        pass: config.smtpPass
      }
    })

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Your Ebook is Ready</title>
      </head>
      <body style="margin:0;padding:0;background-color:#f4f5f7;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
        <table width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="#f4f5f7">
          <tr>
            <td align="center" style="padding:40px 0;">
              <table width="600" border="0" cellspacing="0" cellpadding="0" style="background-color:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,0.05);">
                <!-- Header -->
                <tr>
                  <td bgcolor="#080c10" align="center" style="padding:40px 30px;">
                    <h1 style="color:#ffffff;margin:0;font-size:28px;font-weight:700;">From Chat to Cash</h1>
                    <p style="color:#00e96e;margin:10px 0 0 0;font-size:16px;font-weight:600;letter-spacing:1px;text-transform:uppercase;">Payment Confirmed 🎉</p>
                  </td>
                </tr>
                
                <!-- Body -->
                <tr>
                  <td style="padding:40px 40px;color:#333333;">
                    <p style="font-size:16px;line-height:24px;margin:0 0 20px 0;">Hello <strong>${body.fullName || 'there'}</strong>,</p>
                    <p style="font-size:16px;line-height:24px;margin:0 0 30px 0;">Your payment of <strong>₦${paidAmount.toLocaleString()}</strong> has been successfully processed. Thank you for your purchase!</p>
                    
                    <!-- Download Button -->
                    <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin:0 0 30px 0;">
                      <tr>
                        <td align="center">
                          <a href="${downloadLink}" style="display:inline-block;background-color:#00e96e;color:#080c10;text-decoration:none;font-size:18px;font-weight:bold;padding:16px 40px;border-radius:8px;">Download Ebook Now</a>
                        </td>
                      </tr>
                    </table>
                    
                    <h3 style="font-size:18px;margin:0 0 15px 0;color:#080c10;">Your Included Bonuses:</h3>
                    <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin:0 0 30px 0;">
                      <tr>
                        <td style="padding:10px;background-color:#f8f9fa;border-left:4px solid #00e96e;margin-bottom:8px;display:block;">
                          <strong>✅ 50 Closing Scripts</strong>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:10px;background-color:#f8f9fa;border-left:4px solid #00e96e;margin-bottom:8px;display:block;">
                          <strong>✅ Follow-Up Vault</strong>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:10px;background-color:#f8f9fa;border-left:4px solid #00e96e;display:block;">
                          <strong>✅ Ads to WhatsApp Starter Guide</strong>
                        </td>
                      </tr>
                    </table>
                    
                    <p style="font-size:15px;line-height:24px;margin:0;color:#666666;">If you have any questions or need help, just reply to this email. We're here for you!</p>
                  </td>
                </tr>
                
                <!-- Footer -->
                <tr>
                  <td bgcolor="#f8f9fa" align="center" style="padding:30px;border-top:1px solid #eeeeee;">
                    <p style="margin:0;font-size:13px;color:#999999;">© 2026 From Chat to Cash. All rights reserved.</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `

    await transporter.sendMail({
      from: `"From Chat to Cash" <${config.fromEmail}>`,
      to: paidEmail,
      subject: 'Your Ebook is Ready! 📘 – From Chat to Cash',
      html: htmlContent
    })

    return {
      success: true
    }

  } catch (error: any) {
    console.error('Payment Verification/Email Error:', error)
    return {
      success: false,
      message: error.message || 'Server error'
    }
  }
})
