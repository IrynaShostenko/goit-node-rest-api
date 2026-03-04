import * as contactsService from "../services/contactsServices.js";

import HttpError from "../helpers/HttpError.js";

export const getAllContactsController = async (req, res) => {
  const { id: owner } = req.user;
  const contacts = await contactsService.getContacts({ owner });
  res.json(contacts);
};

export const getOneContactController = async (req, res) => {
  const { id: owner } = req.user;
  const { id } = req.params;
  const contact = await contactsService.getContact({ id, owner });
  if (!contact) {
    throw HttpError(404, `Contact with id ${id} not found`);
  }
  res.json(contact);
};

export const deleteContactController = async (req, res) => {
  const { id: owner } = req.user;
  const { id } = req.params;
  const contact = await contactsService.removeContact({ id, owner });
  if (!contact) {
    throw HttpError(404, `Contact with id ${id} not found`);
  }
  res.json({ message: `Contact successfully deleted!` });
};

export const createContactController = async (req, res) => {
  const { id: owner } = req.user;
  const contact = await contactsService.addContact({ ...req.body, owner });
  res.status(201).json(contact);
};

export const updateContactController = async (req, res) => {
  const { id: owner } = req.user;
  const { id } = req.params;
  const contact = await contactsService.updateContact({ id, owner }, req.body);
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
