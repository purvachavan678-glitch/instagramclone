const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const contactSchema = new mongoose.Schema({
  followerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'USER'
  },
  followed: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'USER'
  },
 
});

contactSchema.pre("save", async function (next) {
  // console.log('pre method', this);
  const user = this;

  if (!user.isModified("password")) {
    next();
  }
  try {
    const saltRound = await bcrypt.genSalt(10);
    const hash_password = await bcrypt.hash(user.password, saltRound);
    user.password = hash_password;
  } catch (error) {
    next(error);
  }
});

const Contacts = new mongoose.model("Contact", contactSchema);

module.exports = Contacts;
