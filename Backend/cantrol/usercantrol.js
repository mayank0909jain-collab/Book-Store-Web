const User = require("../model/user.model");
const bcrypt = require("bcryptjs");

exports.signup = async (req,res)=>{
  const { fullname, email, password } = req.body;

  if(!fullname || !email || !password){
    return res.status(400).json({msg:"All fields required"});
  }

  const userExist = await User.findOne({email});
  if(userExist) return res.status(400).json({msg:"User already exists"});

  const hash = await bcrypt.hash(password,10);

  const user = new User({ fullname, email, password: hash });
  await user.save();

  res.json({msg:"Signup success"});
};

exports.login = async (req,res)=>{
  const { email, password } = req.body;

  const user = await User.findOne({email});
  if(!user) return res.status(404).json({msg:"User not found"});

  const match = await bcrypt.compare(password, user.password);
  if(!match) return res.status(400).json({msg:"Wrong password"});

  res.json({msg:"Login success", user});
};