import app from './app.js' 
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
 console.log('')
 console.log('╔══════════════════════════════════════╗')
 console.log(`║ Server is running on port ${PORT}       ║`)
 console.log('║ http://localhost:' + PORT + '                ║')
 console.log('╚══════════════════════════════════════╝')
 console.log('')
})