const mongoose = require('mongoose');
require('dotenv').config();

async function fixTypo() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const User = require('./models/User');
    const result = await User.updateOne(
      { email: 'krsihikamalviya@gmail.com' },
      { $set: { email: 'krishikamalviya@gmail.com' } }
    );
    console.log('Update result:', result);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

fixTypo();
