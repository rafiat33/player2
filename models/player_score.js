'use strict';
const {
  Model,
  UUID,
  UUIDV4
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class player_score extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  player_score.init({
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue:UUIDV4
    },
    goals: DataTypes.INTEGER,
    redcard: DataTypes.INTEGER,
    yellowcard: DataTypes.INTEGER,
    assist: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'player_score',
  });
  return player_score;
};