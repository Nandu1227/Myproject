import time


def send_whatsapp(user, message):
    print(f"WhatsApp to {user}: {message}")
    return True  # True if delivered, False if failed

def send_sms(user, message):
    print(f"SMS to {user}: {message}")

def send_email(user, message):
    print(f"Email to {user}: {message}")

def check_profile_complete(user):
    # Simulate profile check (True/False)
    return False


users = {"user1@example.com": {"name": "Rohit"}}

for email, user in users.items():
    
    send_whatsapp(user["name"], "Welcome to NxtWave!")
    send_sms(user["name"], "Welcome to NxtWave!")
    send_email(email, "Welcome to NxtWave!")


    if check_profile_complete(user):
        send_email(email, "Congrats! Your profile is complete.")
        continue  # Exit workflow


    for day in range(3):
        delivered = send_whatsapp(user["name"], "Reminder: Complete your profile")
        if not delivered:
            send_sms(user["name"], "Reminder: Complete your profile")
        time.sleep(24 * 60 * 60)  # wait 24 hours before rechecking
        if check_profile_complete(user):
            send_email(email, "Congrats! Your profile is complete.")
            break

    
    send_email(email, "Final Reminder: Complete your profile to enjoy personalized recommendations!")


{
  "botName": "NxtWave Webinar Bot",
  "flow": [
    {
      "type": "collect",
      "fields": ["name", "phone", "email"]
    },
    {
      "type": "question",
      "text": "Are you a student or working professional?",
      "key": "user_type"
    },
    {
      "type": "question",
      "text": "Your background: Tech / Non-Tech?",
      "key": "background"
    },
    {
      "type": "question",
      "text": "Preferred career path: Full Stack / Data Science / AI-ML / Cybersecurity",
      "key": "career_path"
    },
    {
      "type": "question",
      "text": "Ready to start in the next 30 days?",
      "key": "ready"
    },
    {
      "type": "conditional",
      "conditions": [
        {
          "if": "user_type == 'Student' && background == 'Tech'",
          "response": "Great! You’re eligible for our Full Stack Fast-Track."
        },
        {
          "if": "user_type == 'Working Professional' && background == 'Non-Tech'",
          "response": "Awesome! Many professionals like you have transitioned successfully."
        },
        {
          "if": "ready == 'Not interested' || ready == 'Maybe later'",
          "response": "No worries! Feel free to reach out later.",
          "exit": true
        }
      ]
    },
    {
      "type": "send_email",
      "to": "marketing@example.com",
      "format": {
        "name": "{{name}}",
        "email": "{{email}}",
        "phone": "{{phone}}",
        "status": "Hot Lead",
        "careerPath": "{{career_path}}",
        "source": "Webinar Bot"
      }
    }
  ]
}



// server.js
const express = require('express');
const { google } = require('googleapis');
const nodemailer = require('nodemailer');

const app = express();
app.use(express.json());

const SHEET_ID = 'YOUR_GOOGLE_SHEET_ID';

// Dummy Google Sheets integration (use OAuth or API key)
async function addRowToSheet(name, email) {
    console.log(`Adding row to sheet: ${name}, ${email}`);
}

// Sends confirmation email
async function sendConfirmationEmail(to, name) {
    let transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'your.email@gmail.com',
            pass: 'yourpassword'
        }
    });

    await transporter.sendMail({
        from: '"NxtWave" <your.email@gmail.com>',
        to: to,
        subject: 'Thank you for submitting your details!',
        text: `Hi ${name},\n\nThank you for submitting your details. Your response has been recorded successfully.\n\nRegards,\nNxtWave Team`
    });
}

// Webhook endpoint
app.post('/webhook', async (req, res) => {
    const { name, email } = req.body;

    await addRowToSheet(name, email);
    await sendConfirmationEmail(email, name);

    res.status(200).send({ message: 'Success' });
});

app.listen(3000, () => console.log('Server running on port 3000'));

