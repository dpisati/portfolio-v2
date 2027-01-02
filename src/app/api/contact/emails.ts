import type { Contact } from "@/utils/contact";

const site = "https://www.pisati.dev";
const linkedin = "https://www.linkedin.com/in/daniel-pisati/";
const mail = "daniel@pisati.dev";
const role = "UX Designer & Frontend Developer";
const font = "font-family:Arial,Helvetica,sans-serif;";
const link = "color:#075b73;text-decoration:underline;font-weight:bold;";
const button = "background-color:#075b73;border:1px solid #075b73;border-radius:24px;";
const label = "font-size:12px;letter-spacing:1.6px;font-weight:bold;text-transform:uppercase;";
const escape = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");

function layout(preview: string, title: string, body: string) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only">
<title>${title}</title>
<style>@media only screen and (max-width:480px){
.pad{padding:24px 20px!important}.hero{padding:22px 0 22px 20px!important}
.art{width:80px!important;height:auto!important}h1{font-size:25px!important}
.outer{padding:12px 6px!important}
}</style></head>
<body style="margin:0;background:#eff3f6;${font}color:#152332">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all">${preview}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#eff3f6">
<tr><td class="outer" align="center" style="padding:32px 12px">
<!--[if mso]><table role="presentation" width="580"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="max-width:580px;table-layout:fixed;border-radius:20px;overflow:hidden">
<tr><td bgcolor="#000000" style="border-bottom:4px solid #83e5f2">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
<td class="hero" style="${font}padding:32px 0 32px 36px;color:#fff">
<a href="${site}" style="${label}color:#88e3ef;text-decoration:none">Daniel Pisati</a>
<h1 style="font-size:32px;letter-spacing:-1px;line-height:1.14;margin:16px 0 0;color:#fff">${title}</h1></td>
<td align="right" style="padding:12px 12px 0 0"><img class="art" width="136" height="136" src="cid:plane@pisati.dev" alt="" style="display:block;border:0"></td>
</tr></table></td></tr>
<tr><td class="pad" style="${font}padding:32px 36px;color:#152332;font-size:16px;line-height:1.55;overflow-wrap:anywhere;word-wrap:break-word">
${body}
</td></tr>
<tr><td class="pad" bgcolor="#f8fafb" style="${font}border-top:1px solid #dce5eb;padding:24px 36px;font-size:14px;line-height:1.7;color:#435361">
<table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td width="72" valign="middle" style="padding:0 16px 0 0"><img width="72" height="72" src="cid:head@pisati.dev" alt="" style="display:block;border:0"></td>
<td valign="middle" style="${font}font-size:14px;line-height:1.7;color:#435361">
<strong style="font-size:18px;color:#152332;letter-spacing:-.5px">Daniel Pisati<span style="color:#008799">.</span></strong><br>
<a href="mailto:${mail}" style="${link}">${mail}</a><br>
${escape(role)}<br>
<a href="${site}" style="${link}">pisati.dev</a> &nbsp;·&nbsp; <a href="${site}/projects" style="${link}">Projects</a> &nbsp;·&nbsp; <a href="${linkedin}" style="${link}">LinkedIn</a>
</td></tr></table>
</td></tr></table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table></body></html>`;
}

export function contactEmails({ name, email, message }: Contact) {
  const sender = escape(name);
  const address = escape(email);
  const reply = "mailto:" + encodeURIComponent(email).replace("%40", "@");
  const thanks = "Thanks for getting in touch through my portfolio. Your message has reached me, and I’ll get back to you at this address.";
  const followUp = "If there’s anything you’d like to add, just reply to this email.";
  const signature = `Daniel Pisati\n${mail}\n${role}\n${site}\n${site}/projects\n${linkedin}`;

  return {
    notification: {
      subject: `New portfolio message from ${name}`,
      text: `${name}\n${email}\n\n${message}\n\nReply to this email to contact the sender.\n\n${signature}`,
      html: layout("A new message from the Let’s chat form.", "New message", `
        <div style="${label}color:#516473">From</div>
        <div style="font-size:22px;line-height:1.3;margin:6px 0 2px;font-weight:bold">${sender}</div>
        <a href="${reply}" style="${link}">${address}</a>
        <div style="background:#f2f7fa;border-left:3px solid #40bbce;padding:18px;margin:24px 0;word-break:break-word">${escape(message).replace(/\r\n?|\n/g,"<br>")}</div>
        <table role="presentation" cellpadding="0" cellspacing="0"><tr><td bgcolor="#075b73" style="${button}">
        <a href="${reply}" style="${font}display:inline-block;padding:12px 22px;color:#ffffff;font-size:16px;line-height:1.3;font-weight:bold;text-decoration:none"><span style="color:#ffffff">Reply to sender &rarr;</span></a></td></tr></table>`),
    },
    confirmation: {
      subject: "Thanks for getting in touch | Daniel Pisati",
      text: `Hi ${name},\n\n${thanks}\n\n${followUp}\n\nCheers,\n${signature}`,
      html: layout("I’ve received your message and will reply here.", "Thanks for reaching out!", `
        <p style="margin:0 0 16px;font-weight:bold;font-size:19px">Hi ${sender},</p>
        <p style="margin:0 0 16px">${thanks}</p>
        <p style="margin:0 0 24px">${followUp}</p>
        <p style="margin:0">Cheers,<br><strong style="font-size:20px">Daniel</strong></p>`),
    },
  };
}
