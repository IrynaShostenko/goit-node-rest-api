import Contact from "../db/models/Contact.js";

export const getContacts =  () => Contact.findAll();

export const addContact = (data) => Contact.create(data);

export const getContactById = (id) => Contact.findByPk(id);

export const updateContactById = async (id, data) => {
    const contact = await getContactById(id);
  if (!contact) {
      return null;
    }
  await contact.update(data);
  return contact;
};

export const removeContact = async (id) => {
    const contact = await getContactById(id);
    if (!contact) {
      return null;
    }
    await contact.destroy();
    return contact;
};

export const updateStatusContact = async (id, data) => {
  const contact = await getContactById(id);
  if (!contact) {
    return null;
  }
  await contact.update(data);
  return contact;
};