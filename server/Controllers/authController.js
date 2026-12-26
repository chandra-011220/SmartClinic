const jwt=require('jsonwebtoken');
const User=require('./../Models/userModel');
const catchAsync=require('./../utils/catchAsync');
const AppError=require('./../utils/appError');
const Cryption=require('../utils/Cryption');


const signToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || '7d'
    });
};

exports.protect = catchAsync(async (req, res, next) => {
    let token;
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer ')
    ) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        return next(new AppError('Authentication required. Please log in.', 401));
    }

    let decoded;
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
        return next(new AppError('Invalid or expired token. Please log in again.', 401));
    }

    const currentUser = await User.findById(decoded.id);
    if (!currentUser) {
        return next(new AppError('The user belonging to this token no longer exists.', 401));
    }

    req.user = currentUser;
    next();
});

exports.restrictTo = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return next(new AppError('You do not have permission to perform this action.', 403));
        }
        next();
    };
};


exports.signup=catchAsync(async(req,res,next)=>{

// console.log(req.body.name);
// console.log(req.body.email);
// console.log(req.body.password);
// console.log(req.body.passwordConfirm);
    
    const {name,email,password,passwordConfirm} = req.body;

    const newUser =await User.create({
        name,
        email,
        password,
        passwordConfirm
    });


    const token = signToken(newUser._id, newUser.role);
    const { encryptedData } = Cryption.encrypt(newUser._id.toString());

    res.status(201).json({
        status: 'success',
        token,
        role: newUser.role,
        name: newUser.name,
        data: {
            user: newUser,
            encryptedData
        },
        email
    });
})

exports.login = catchAsync(async (req, res, next) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return next(new AppError('Please provide email and password', 400));
    }

    const user = await User.findOne({ email }).select('+password');
    

    if (!user || !(await user.correctPassword(password, user.password))) {
        return next(new AppError('Incorrect email or password', 401));
    }

    const name = user.name;
    const token = signToken(user._id, user.role);
    const { encryptedData } = Cryption.encrypt(user._id.toString());
    res.status(200).json({
        status: 'success',
        token,
        role: user.role,
        data: {
            encryptedData
        },
        email,
        name
    });
});