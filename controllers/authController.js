
const User = require('../models/userModel');
const jwt = require('jsonwebtoken');
const bcrypt=require('bcrypt');


// const hashedPassword = await bcrypt.hash(req.body.password, 10);
// exports.register = async (req, res) => {
//   const user = await User.create(req.body);
//   res.json(user);
// };


exports.register = async (req, res) => {
  const hashedPassword = await bcrypt.hash(req.body.password, 10);

  const user = await User.create({
    ...req.body,
    password: hashedPassword
  });

  res.json(user);
};



// exports.login = async (req, res) => {
//   const user = await User.findOne({ email: req.body.email });

//   if (!user) return res.status(400).json({ msg: 'User not found' });

  //no password hashing 
  // if (user.password !== req.body.password) {
  //   return res.status(400).json({ msg: 'Wrong password' });
  // }


//   const token = jwt.sign(
//     { id: user._id, role: user.role },
//     process.env.JWT_SECRET
//   );

//   res.json({ token });
// };


// ----------------------------------HASHING-----------------------------
exports.login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user) return res.status(400).json({ msg: 'User not found' });

  const isMatch = await bcrypt.compare(req.body.password, user.password);

  if (!isMatch) {
    return res.status(400).json({ msg: 'Wrong password' });
  }

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET
  );

  res.json({ msg: 'Login successful', token });
};
