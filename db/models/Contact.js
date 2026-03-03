import sequelize from "../sequelize.js";
import { DataTypes } from "sequelize";


const Contact = sequelize.define(
  'contact', {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    favorite: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  }

);

// Contact.sync({ alter: true }); //для внесення змін у структуру таблиці, без видалення даних, додавання нових полів тільки, якщо вони необов'язкові (allowNull: false, defaultValue=false)
// Contact.sync({ force: true }); //для повного оновлення структури таблиці, видаляючи всі дані 

export default Contact;