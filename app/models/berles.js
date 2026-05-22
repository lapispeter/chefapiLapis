import { DataTypes } from 'sequelize'
import sequelize from '../database/database.js'

const Berles = sequelize.define('berlesek', 
{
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


    totalPrice: {
    type: DataTypes.VIRTUAL,
            get() {
                const start = new Date(this.startDate)
                const end = new Date(this.endDate)

                const diffDate = end - start
                const diffDays = Math.ceil(diffDate / (1000 * 60 * 60 * 24)) + 1

                return this.dailyRate * diffDays + this.baseFee
            }
    }

},
{
    timestamps: true,
    freezeTableName: true
})

export default Berles