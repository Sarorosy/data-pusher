"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class AccountMember extends Model {
    static associate(models) {
      this.belongsTo(models.Account, { foreignKey: "account_id" });
      this.belongsTo(models.User, { foreignKey: "user_id" });
      this.belongsTo(models.Role, { foreignKey: "role_id" });
    }
  }
  AccountMember.init({
    member_id: { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true },
    account_id: { type: DataTypes.BIGINT, allowNull: false },
    user_id: { type: DataTypes.BIGINT, allowNull: false },
    role_id: { type: DataTypes.BIGINT, allowNull: false },  
    created_by: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    updated_by: {
      type: DataTypes.BIGINT,
      allowNull: false
    }
  }, { sequelize, modelName: "AccountMember", tableName: "account_members", underscored: true, timestamps: true });
  return AccountMember;
};
