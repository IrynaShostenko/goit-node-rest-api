import Contact from "../db/models/Contact.js";

export const getContacts = (where) => Contact.findAll({ where });

export const addContact = (data) => Contact.create(data);

export const getContact = where => Contact.findOne({ where });

export const updateContact = async (where, data) => {
  const contact = await getContact(where);
  if (!contact) {
    return null;
  }
  await contact.update(data);
  return contact;
};

export const removeContact = async (where) => {
  const contact = await getContact(where);
  if (!contact) {
    return null;
  }
  await contact.destroy();
  return contact;
};

export const updateStatusContact = async (id, data) => {
  const contact = await getContact({ id });
  if (!contact) {
    return null;
  }
  await contact.update(data);
  return contact;
};
