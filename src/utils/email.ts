import nodemailer from 'nodemailer';

export const sendEmail = async (email: string, subject: string, text: string) => {
    // In a real application, configure the transporter with your SMTP settings
    // For now, we will log the email content to the console for development

    console.log(`
    
    
    ****************************************************
    ****************************************************
    
    [MOCK EMAIL] 
    To: ${email}
    Subject: ${subject}
    
    >>> OTP: ${text} <<<
    
    ****************************************************
    ****************************************************
    
    
    `);

    // Example of how to configure a real transporter:
    /*
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject,
        text,
    });
    */
};
