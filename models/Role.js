"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Role extends Model {
    static associate(models) {
      this.hasMany(models.AccountMember, { foreignKey: "role_id" });
    }
  }
  Role.init({
    role_id: { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true },
    role_name: { type: DataTypes.ENUM("Admin", "Normal"), allowNull: false }
  }, { sequelize, modelName: "Role", tableName: "roles", underscored: true, timestamps: true });
  return Role;
};
