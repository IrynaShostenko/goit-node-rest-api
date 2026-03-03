
import { Router } from "express";
import {
  getAllContactsController,
  createContactController,
  getOneContactController,
  deleteContactController,
  updateContactController,
  updateFavoriteController,
} from "../controllers/contactsControllers.js";

import validateBody from "../helpers/validateBody.js";
import { createContactSchema, updateContactSchema, updateFavoriteSchema } from "../schemas/contactsSchemas.js";

const contactsRouter = Router();

contactsRouter.get("/", getAllContactsController);

contactsRouter.post("/", validateBody(createContactSchema), createContactController);

contactsRouter.get("/:id", getOneContactController);

contactsRouter.delete("/:id", deleteContactController);

contactsRouter.put("/:id", validateBody(updateContactSchema), updateContactController);

contactsRouter.patch("/:id/favorite", validateBody(updateFavoriteSchema), updateFavoriteController);

export default contactsRouter;
