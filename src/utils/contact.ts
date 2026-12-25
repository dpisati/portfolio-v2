export interface Contact {
  name: string;
  email: string;
  message: string;
}

export const limits = { name: 80, email: 254, message: 3000 };

export function checkContact(input: Contact) {
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();
  const errors: Partial<Contact> = {};

  if (!name) errors.name = "Please enter your name.";
  else if (!/\p{L}/u.test(name) || name.length > limits.name || /[<>@\r\n]|https?:|www\./i.test(name)) {
    errors.name = "Please enter your name, without links or an email address.";
  }
  if (
    email.length > limits.email ||
    email.includes("..") ||
    !/^[^\s@,;:<>"]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*\.[a-z]{2,}$/i.test(
      email,
    )
  ) {
    errors.email = "Please enter an email like name@example.com.";
  }
  const links = message.match(/(?:https?:\/\/|www\.)\S+/gi) ?? [];
  const words = message.replace(/(?:https?:\/\/|www\.)\S+/gi, "").trim();
  if (message.length > limits.message)
    errors.message = "Please keep your message under 3,001 characters.";
  else if (links.length > 2) errors.message = "Please share up to two links.";
  else if (words.length < 20 || !/\p{L}/u.test(words) || /^(..{0,5})\1{3,}$/u.test(words)) {
    errors.message = "Please tell me a little more (at least 20 characters, excluding links).";
  }
  return { errors, body: { name, email, message } };
}
