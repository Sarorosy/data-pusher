"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Account extends Model {
    static associate(models) {
      this.belongsTo(models.User, { foreignKey: "created_by", as: "creator" });
      this.belongsTo(models.User, { foreignKey: "updated_by", as: "updater" });
      this.hasMany(models.Destination, { foreignKey: "account_id" });
      this.belongsToMany(models.User, { through: models.AccountMember, foreignKey: "account_id" });
      this.hasMany(models.Log, { foreignKey: "account_id" });
    }
  }
  Account.init({
    account_id: { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true },
    account_name: { type: DataTypes.STRING, allowNull: false },
    app_secret_token: { type: DataTypes.STRING, allowNull: false, unique: true },
    website: { type: DataTypes.STRING }
  }, { sequelize, modelName: "Account", tableName: "accounts", underscored: true, timestamps: true });
  return Account;
};
