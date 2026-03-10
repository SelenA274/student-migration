import mongoose from 'mongoose'

const studentSchema = new mongoose.Schema({

   firstName: {
      type: String,
      required: [true, 'חובה פרטי שם'],
      trim: true
   },
   lastName: {
      type: String,
      required: [true, 'חובה משפחה שם'],
      trim: true
   },
   email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
   },
   createdAt: {
      type: Date,
      default: Date.now
   },
   averageGrade: {
      type: Number,
      min: 0,
      max: 100,
      default: null,    
   },
   address: {
      type: String,
      default: '',
   },
   department: {
      type: String,
      enum: ['לא שויך', 'פיזיקה ', 'מתמטיקה ', 'חשמל הנדסת ', ' המחשב מדעי '],
      default: 'לא שויך',
   },
   updatedAt: {
      type: Date,
      default: null,
   },
   migrated: {
      type: Boolean,
      default: false,  
   },
})

export default mongoose.model('Student', studentSchema)