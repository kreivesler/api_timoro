const { Model } = require('sequelize')



module.exports = (sequelize, DataTypes)=> {
    class Event extends Model {

    }

    Event.init(
        {
            id: {
                type: DataTypes.UUID,
                primaryKey: true,
                defaultValue: DataTypes.UUIDV4
            },
            webhook_event_id: {
                type: DataTypes.STRING,
                allowNull: false
            },
            event: {
                type: DataTypes.STRING,
                allowNull: false
            }
        },
        {
            sequelize,
            modelName: 'Event',
            tableName: 'events',
            timestamps: true,
            underscored: true,
            indexes: [
                {fields: ['webhook_event_id', 'event']}
            ]
        }
    )

    return Event
}