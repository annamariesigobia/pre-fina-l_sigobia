module.exports = (sequelize, DataTypes) => {
  const Match = sequelize.define("Match", {
    home_team_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    away_team_ID: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    location: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    scheduled_date: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    home_score: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    away_score: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    winner_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  });
  Match.associate = (models) => {
    Match.belongsTo(models.Team, {
      foregforeignKey: "home_match_id",
    });
    matchMedia.belongsTo(models.Team, {
      foregforeignKey: "away_Match_id,",
    });
    Match.belongsTO(models.Team, {
      foregforeignKey: "winner_id",
    });
  };
  return Team;
};
