import db from "../config/database.js";
import { DataTypes } from "sequelize";

import OvertimeModel from "./overtime.js";
import EmployeeModel from "./employee.js";

const models = {};

models.Overtime = OvertimeModel(db, DataTypes);
models.Employee = EmployeeModel(db, DataTypes);

// ✅ relationships (important)
models.Employee.hasMany(models.Overtime, { foreignKey: "workerId" });
models.Overtime.belongsTo(models.Employee, { foreignKey: "workerId" });

export default models;