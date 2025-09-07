"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Destination extends Model {
    static associate(models) {
      this.belongsTo(models.Account, { foreignKey: "account_id" });
      this.hasMany(models.Log, { foreignKey: "destination_id" });
    }
  }
  Destination.init({
    destination_id: { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true },
    account_id: { type: DataTypes.BIGINT, allowNull: false },
    url: { type: DataTypes.STRING, allowNull: false },
    http_method: { type: DataTypes.ENUM("GET", "POST", "PUT", "DELETE"), allowNull: false },
    headers: { type: DataTypes.JSON, allowNull: false },
    created_by: { type: DataTypes.BIGINT, allowNull: false },  // ✅ add this
  updated_by: { type: DataTypes.BIGINT, allowNull: false }
  }, { sequelize, modelName: "Destination", tableName: "destinations", underscored: true, timestamps: true });
  return Destination;
};
