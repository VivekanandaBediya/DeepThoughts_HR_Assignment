import { DataTypes } from "sequelize";
import db from "../config/database.js";

const Overtime = db.define("overtime", {
  workerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  hours: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  reason: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
}, {
  freezeTableName: true   //IMPORTANT FIX
});

export default Overtime;