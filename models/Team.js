module.exports = (sequelize, DataTypes) => {
  const Team = sequelize.define("Team", {
    name: {
      type: DataTypes.STRING,
      allownull: false,
    },
  });
  Team.associate = (models) => {
    Team.hasMany(models.Player);
  };
  return Team;
};
