'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class player_db extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  player_db.init({
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4
    },
    playerName: DataTypes.STRING,
    playerClub: DataTypes.STRING,
    playerCountry: DataTypes.STRING,
    playerWages: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'player_db',
  });
  return player_db;
};