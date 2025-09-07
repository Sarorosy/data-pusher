"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Log extends Model {
    static associate(models) {
      this.belongsTo(models.Account, { foreignKey: "account_id" });
      this.belongsTo(models.Destination, { foreignKey: "destination_id" });
    }
  }
  Log.init({
    log_id: { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true },
    event_id: { type: DataTypes.STRING, allowNull: false, unique: true },
    account_id: { type: DataTypes.BIGINT, allowNull: false },
    destination_id: { type: DataTypes.BIGINT, allowNull: true },
    received_timestamp: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    processed_timestamp: { type: DataTypes.DATE },
    received_data: { type: DataTypes.JSON, allowNull: false },
    status: { type: DataTypes.ENUM("success", "failed"), allowNull: false }
  }, { sequelize, modelName: "Log", tableName: "logs", underscored: true, timestamps: false });
  return Log;
};
