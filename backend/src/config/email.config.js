const nodemailer = require ("nodemailer");

 
const transpoter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: false,
    auth : {
        user : process.env.SMTP_USER,
        pass : process.env.SMTP_PASS
    }
})
  const sendEmail = async (to,subject,text,html)=>{
    const mailOptions = {
        from: process.env.SMTP_FROM,
        to,
        subject,
        text,
        html
    };

    try{
        await transpoter.sendMail(mailOptions);
        console.log(`Email sent successfully!`)
    }catch(error){
        console.error(` Error sending Email:`,error);

    }
  }



module.exports  = {sendEmail} ;