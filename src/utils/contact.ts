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
  else if (
    !/\p{L}/u.test(name) ||
    name.length > limits.name ||
    /[<>@\r\n]|https?:|www\./i.test(name)
  ) {
    errors.name = "Use your name only.";
  }
  if (
    email.length > limits.email ||
    email.includes("..") ||
    !/^[^\s@,;:<>"]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*\.[a-z]{2,}$/i.test(
      email,
    )
  ) {
    errors.email = "Enter a valid email address.";
  }
  const links = message.match(/(?:https?:\/\/|www\.)\S+/gi) ?? [];
  const words = message.replace(/(?:https?:\/\/|www\.)\S+/gi, "").trim();
  if (message.length > limits.message) errors.message = "Use up to 3,000 characters.";
  else if (links.length > 2) errors.message = "Use up to two links.";
  else if (words.length < 20 || !/\p{L}/u.test(words) || /^(..{0,5})\1{3,}$/u.test(words)) {
    errors.message = "Add 20 characters without links.";
  }
  return { errors, body: { name, email, message } };
}
