import { DataTypes } from "sequelize";
import db from "../config/database.js";

const Employee = db.define("data_pegawai", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nama_pegawai: {
    type: DataTypes.STRING,
  },
}, {
  freezeTableName: true   // 🔥 IMPORTANT FIX
});

export default Employee;