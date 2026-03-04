const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User");

const Appointment = sequelize.define("Appointment", {
  doctorName: { type: DataTypes.STRING, allowNull: false },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  time: { type: DataTypes.STRING, allowNull: false },
  reason: { type: DataTypes.TEXT },
  status: {
    type: DataTypes.ENUM("Pending", "Confirmed", "Cancelled"),
    defaultValue: "Pending",
  },
});

// Setting up the Relationship
User.hasMany(Appointment, { foreignKey: "userId", onDelete: "CASCADE" });
Appointment.belongsTo(User, { foreignKey: "userId" });

module.exports = Appointment;