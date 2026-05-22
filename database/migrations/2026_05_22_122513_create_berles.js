import { DataTypes } from 'sequelize';

async function up({context: QueryInterface}) {
  await QueryInterface.createTable('berlesek', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    uid: {
        type: DataTypes.INTEGER,
       allowNull: false
    },


    chefId: {
        type: DataTypes.INTEGER,
       allowNull: false
    },


    startDate: {
        type: DataTypes.DATE,
       allowNull: false
    },


    endDate: {
        type: DataTypes.DATE,
       allowNull: false
    },


    dailyRate: {
        type: DataTypes.INTEGER,
       allowNull: false
    },


    baseFee: {
        type: DataTypes.INTEGER,
       allowNull: false
    },
    createdAt: { type: DataTypes.DATE },
    updatedAt: { type: DataTypes.DATE }    
  });
}

async function down({context: QueryInterface}) {
  await QueryInterface.dropTable('berlesek');
}

export { up, down }
