import express from 'express'
import {getMigrationStatus, runMigration, rollbackMigration} from "../controllers/migration.controller.js"
const router = express.Router()


const requireSecret = (req, res, next) => {
    const secret = req.headers['x-migration-secret']
    if (secret !== process.env.MIGRATION_SECRET) {
        return res.status(401).json({
            success: false,
            message: 'Unauthorized — missing or invalid migration secret',
        })
    }
    next()
}

router.get('/status', getMigrationStatus);
router.post('/run', requireSecret, runMigration);
router.post('/rollback', requireSecret, rollbackMigration);
export default router