const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Doctor = sequelize.define("Doctor", {
  name: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  specialty: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  availableTime: { 
    type: DataTypes.STRING, // e.g., "9:00 AM - 5:00 PM"
    allowNull: false 
  }
});

module.exports = Doctor;