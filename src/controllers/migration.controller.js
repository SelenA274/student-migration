import { runMigrationLogic } from '../migrations/addStudentDetails.js';
import Student from '../models/Student.js'


const getMigrationStatus = async (req, res) => {
    try {
        const total = await Student.countDocuments()
        const migrated = await Student.countDocuments({ migrated: true })
        const pending = total - migrated
        res.json({
            success: true,
            data: {
                total,
                migrated,
                pending,
                isComplete: pending === 0,
            },
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        })
    }
}


const runMigration = async (req, res) => {
    const { dryRun = false } = req.body
    try {
        console.log(`\n[${new Date().toISOString()}] Migration triggered via API`)
        console.log(`Dry Run: ${dryRun}`)
        const report = await runMigrationLogic({ dryRun })
        res.json({
            success: true,
            message: dryRun ? 'Dry run completed — no changes made' : 'Migration completed', report,
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        })
    }
}

const rollbackMigration = async (req, res) => {
    try {
        const result = await Student.updateMany(
            { migrated: true },
            {
                $unset: {
                    averageGrade: '', 
                    address: '', 
                    department: '',
                    updatedAt: '', 
                    migrated: ''
                }
            }
        )
        res.json({
            success: true,
            message: 'Rollback completed',
            modifiedCount: result.modifiedCount,
        })
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: error.message 
        })
    }
}
export { getMigrationStatus, runMigration, rollbackMigration }