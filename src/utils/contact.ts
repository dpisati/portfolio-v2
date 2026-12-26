export interface Contact {
  name: string;
  email: string;
  message: string;
}

export const limits = { minMessage: 20, name: 80, email: 254, message: 3000 };

const linkPattern = /(?:https?:\/\/|www\.)\S+/gi;

export function messageText(message: string) {
  return message.replace(linkPattern, "").trim();
}

export function checkContact(input: Contact) {
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();
  const errors: Partial<Contact> = {};

  if (!name) errors.name = "Please enter your name.";
  else if (
    !/\p{L}/u.test(name) ||
    name.length > limits.name ||
    /[<>@\r\n]|https?:|www\./i.test(name)
  ) {
    errors.name = "Use your name, without links.";
  }
  if (
    email.length > limits.email ||
    email.includes("..") ||
    !/^[^\s@,;:<>"]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*\.[a-z]{2,}$/i.test(
      email,
    )
  ) {
    errors.email = "Try alex@example.com.";
  }
  const links = message.match(linkPattern) ?? [];
  const words = messageText(message);
  if (message.length > limits.message) errors.message = "Use up to 3,000 characters.";
  else if (links.length > 2) errors.message = "Use up to two links.";
  else if (words.length < limits.minMessage) errors.message = "Add more text. Links don’t count.";
  else if (!/\p{L}/u.test(words) || /^(..{0,5})\1{3,}$/u.test(words)) {
    errors.message = "Tell me a little more in your own words.";
  }
  return { errors, body: { name, email, message } };
}
