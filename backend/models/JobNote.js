import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';
import JobApplication from './JobApplication.js';

const JobNote = sequelize.define('JobNote', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    type: {
        type: DataTypes.STRING,
        defaultValue: 'note', // 'note', 'status_change', 'interview'
        allowNull: false
    },
    jobId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: JobApplication,
            key: 'id'
        }
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
});

// Define association
JobApplication.hasMany(JobNote, { foreignKey: 'jobId', onDelete: 'CASCADE' });
JobNote.belongsTo(JobApplication, { foreignKey: 'jobId' });

export default JobNote;
