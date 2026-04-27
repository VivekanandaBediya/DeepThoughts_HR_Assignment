import { Sequelize } from 'sequelize';

const db = new Sequelize('db_penggajian3', 'root', '', {
    host: "localhost",
    dialect: "mysql"
});

try {
    await db.authenticate();
    console.log("Database connected successfully.");
} catch (error) {
    console.error("Unable to connect to database:", error.message);
}

export default db;