import Student from '../models/Student.js';
import { sendMigrationReport } from '../services/email.service.js';

const DEPARTMENTS = ['הנדסת תוכנה', 'הנדסת חשמל', 'מתמטיקה', 'פיזיקה']

const runMigrationLogic = async ({ dryRun = false } = {}) => {
    const startTime = Date.now()
    const errors = []
    let updated = 0
    let skipped = 0
    let failed = 0


    //ספירת מסמכים
    const total = await Student.countDocuments()
    const alreadyMigrated = await Student.countDocuments({
        migrated: true
    })
    const toMigrate = total - alreadyMigrated
    skipped = alreadyMigrated
    console.log(`[Migration] Total: ${total}, Pending: ${toMigrate}, Dry: ${dryRun}`)
    if (toMigrate === 0) {
        return {
            total,
            updated: 0,
            skipped,
            failed: 0,
            duration: '0s',
            errors: [],
            message: 'Nothing to migrate'
        }
    }


    // לא מבצע שינויים — Run Dry
    if (dryRun) {
        return {
            total, updated: 0, skipped, failed: 0,
            duration: '0s', 
            errors: [],
            message: `Dry run: ${toMigrate} documents would be updated`
        }
    }
    const studentsToUpdate = await Student.find({
        migrated: { $ne: true }
    })

    // First Method
    // for (const student of studentsToUpdate) {
    //     try {
    //         const randomDept = DEPARTMENTS[Math.floor(Math.random() * DEPARTMENTS.length)];
    //         // מעדכן שדות ספציפיים בלבד, לא משכתב את כל המסמך — set$ //
    //         await Student.updateOne(
    //             { _id: student._id }, // filter
    //             {
    //                 $set: {
    //                     averageGrade: null, // יעודכן ידנית בהמשך
    //                     address: '',
    //                     department: randomDept,
    //                     updatedAt: new Date(), migrated: true, // סימון שעבר מיגרציה 
    //                 }
    //             }
    //         )
    //         updated++;
    //     } catch (err) {
    //         failed++;
    //         errors.push({ id: student._id.toString(), message: err.message })
    //     }
    // }
// ------------------------------------------------------------------------------------


//  Second Method - בונוס
// לא נכתוב מה הנושא שכל סטודנט לומד, כי אחרת יצא שלכל עשרה סטודנטים יהיה אותו נושא.
    const BATCH_SIZE = 10;
    for (let i = 0; i < studentsToUpdate.length; i += BATCH_SIZE) {
        const batch = studentsToUpdate.slice(i, i + BATCH_SIZE);
        const ids = batch.map(s => s._id);
        await Student.updateMany(
            { _id: { $in: ids } },
            {
                $set: {
                    department: 'אין נתונים ', 
                    updatedAt: new Date(), 
                    migrated: true
                }
            }
        )
        updated += batch.length
    }
    //הזמן בשניות
    const duration = `${((Date.now() - startTime) / 1000).toFixed(2)}s`



    //שליחת מייל
    await sendMigrationReport({
        total, updated, skipped, failed, duration, errors
    })
    return { total, updated, skipped, failed, duration, errors }
}

export { runMigrationLogic }