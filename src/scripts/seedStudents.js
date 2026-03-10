import 'dotenv/config'
import mongoose from 'mongoose'
import Student from '../models/Student.js'


const firstNames = ['שירה', 'דניאל', 'נועה', 'יעל', 'ליאור', 'אבי', 'הילה', 'אדם', 'תמר', 'רון', 'מיכל', 'עומר']
const lastNames = ['אבוטבול', 'ביטון', 'פרץ', 'מזרחי', 'לוי', 'כהן']
const getRandom = arr => arr[Math.floor(Math.random() * arr.length)]

async function seed() {
    await mongoose.connect(process.env.MONGO_URI)
    await Student.deleteMany({})
    console.log('נמחקו רשומות קיימות')

    const students = [];
    for (let i = 1; i <= 50; i++) {
        students.push({
            firstName: getRandom(firstNames),
            lastName: getRandom(lastNames),
            email: `student${i}@university.ac.il`,
            createdAt: new Date(Date.now() - i * 86400000),
        })
    }

    await Student.insertMany(students)
    console.log(`נוצרו 50 סטודנטים ללא השדות החדשים`)
    await mongoose.disconnect()
    process.exit(0)
}

seed().catch(err => {console.error(err); process.exit(1)})