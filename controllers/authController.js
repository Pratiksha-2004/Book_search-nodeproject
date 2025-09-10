// // const User = require('../models/User');
// // const bcrypt = require('bcryptjs');

// // const registerUser = async (req, res) => {
// //   const { name, email, password } = req.body;

// //   try {
// //     let user = await User.findOne({ email });
// //     if (user) return res.status(400).json({ msg: 'User already exists' });

// //     const hashedPassword = await bcrypt.hash(password, 10);

// //     user = new User({ name, email, password: hashedPassword });
// //     await user.save();

// //     res.status(201).json({ msg: 'User registered successfully' });
// //   } catch (err) {
// //     console.error(err.message);
// //     res.status(500).send('Server Error');
// //   }
// // };

// // module.exports = { registerUser };
// const User = require('../models/User');
// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');

// const registerUser = async (req, res) => {
//   const { name, email, password } = req.body;

//   try {
//     // Check if the user already exists
//     let user = await User.findOne({ email });
//     if (user) return res.status(400).json({ msg: 'User already exists' });

//     // Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // Create new user
//     user = new User({ name, email, password: hashedPassword });
//     await user.save();

//     // Create JWT Token
//     const token = jwt.sign(
//       { id: user._id },
//       process.env.JWT_SECRET, // ✅ must be defined in .env
//       { expiresIn: '1d' }
//     );

//     res.status(201).json({
//       msg: 'User registered successfully',
//       token,
//       user: {
//         id: user._id,
//         name: user.name,
//         email: user.email
//       }
//     });
//   } catch (err) {
//     console.error('Register Error:', err.message);
//     res.status(500).send('Server Error');
//   }
// };

// module.exports = { registerUser };
