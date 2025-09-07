"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      this.hasMany(models.Account, { foreignKey: "created_by", as: "createdAccounts" });
      this.hasMany(models.Account, { foreignKey: "updated_by", as: "updatedAccounts" });
      this.belongsToMany(models.Account, { through: models.AccountMember, foreignKey: "user_id" });
    }
  }
  User.init({
    user_id: { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true },
    email: { type: DataTypes.STRING, unique: true, allowNull: false },
    password: { type: DataTypes.STRING, allowNull: false }
  }, { sequelize, modelName: "User", tableName: "users", underscored: true, timestamps: true });
  return User;
};
