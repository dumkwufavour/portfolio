import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    console.log("GMAIL_USER:", process.env.GMAIL_USER); // Log the GMAIL_USER value
    console.log("GMAIL_PASS:", process.env.GMAIL_PASS); // Log the GMAIL_PASS value

    const { name, email, message } = await req.json();

    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    let mailOptions = {
      from: email,
      to: process.env.GMAIL_USER,
      subject: `Message from ${name}`,
      text: message,
    };

    await transporter.sendMail(mailOptions);
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (error) {
    console.error("Error sending email:", error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { status: 500 }
    );
  }
}
