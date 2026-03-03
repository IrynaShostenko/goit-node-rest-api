import * as contactsService from "../services/contactsServices.js";

import HttpError from "../helpers/HttpError.js";

export const getAllContactsController = async (req, res) => {
  const contacts = await contactsService.getContacts();
  res.json(contacts);
};

export const getOneContactController = async (req, res) => {
  const { id } = req.params;
  const contact = await contactsService.getContactById(id);
  if (!contact) {
    throw HttpError(404, `Contact with id ${id} not found`);
  }
  res.json(contact);
};

export const deleteContactController = async (req, res) => {
  const { id } = req.params;
  const contact = await contactsService.removeContact(id);
  if (!contact) {
    throw HttpError(404, `Contact with id ${id} not found`);
  }
  res.json({ message: `Contact successfully deleted!` });
};

export const createContactController = async (req, res) => {
  const contact = await contactsService.addContact(req.body);
  res.status(201).json(contact);
};

export const updateContactController = async (req, res) => {
  const { id } = req.params;
  const contact = await contactsService.updateContactById(id, req.body);
  if (!contact) {
    throw HttpError(404, `Contact with id ${id} not found`);
  }

  res.json(contact);
};

export const updateFavoriteController = async (req, res) => {
  const { id } = req.params;
  const contact = await contactsService.updateStatusContact(id, req.body);
  if (!contact) {
    throw HttpError(404, `Contact with id ${id} not found`);
  }
  res.status(200).json(contact);
};
