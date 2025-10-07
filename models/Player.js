module.exports = (sequelize, DataTypes) => {
  const Player = sequelize.define("Player", {
    name: {
      type: DataTypes.STRING,
      allownull: false,
    },
    posisition: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });
  Player.associate = (models) => {
    Player.hasMany(models.Team);
  };
  return Player;
};
