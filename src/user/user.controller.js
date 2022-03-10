const userService = require("./user.service");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { hashPassword } = require("./user.utils");

// check jwt token
// get current user
// add user id and user to request headers
module.exports.isAuthenticated = async (req, res, next) => {
  // console.log("checking auth", req.headers);
  try {
    const verified = await jwt.verify(
      req.headers.token,
      process.env.JWT_SECRET
    );

    const currentUser = await userService.findUserById(verified.data._id);

    if (!verified && !currentUser) {
      return res.status(400).json({
        error: true,
        data: null,
        token: null,
        message: "user not authenticated or does not exist",
      });
    }
    req.headers._id = verified.data.id;
    req.user = currentUser;
    console.log('req.user', req.user);
    next();
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      error: e.message,
      data: undefined,
      token: undefined,
      message: "something went wrong",
    });
  }
};

module.exports.register = async (req, res) => {
  console.log("register user req received..", req.body);
  try {
    const { body } = req;
    const saltRound = 10;
    const existing = await userService.findUserByEmail(req.body.email);
    if (existing)
      return res
        .status(201)
        .json({ error: true, message: "Email already exists.." });
    body.password = await hashPassword(body.password, saltRound);
    const user = await userService.createUser(body);
    console.log(user);
    const userObj = JSON.parse(JSON.stringify(user));
    delete userObj.password;

    const token = await jwt.sign(
      {
        id: userObj._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );
    const refresh = await jwt.sign(
      {
        id: userObj._id,
      },
      process.env.REFRESH_SECRET
    );

    const refreshToken = await userService.addToken({ token: refresh });

    // send verification code
    // await verifyController.sendVerificationMail(body.email);

    return res.status(200).json({
      error: false,
      token,
      refresh: refreshToken.token,
      message: "registration completed, verify email to confirm.",
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      error: e,
      data: null,
      token: null,
      message: "something went wrong",
    });
  }
};

const comparePassword = (password, hash) => {
  return new Promise((resolve, reject) => {
    bcrypt.compare(password, hash, (err, match) => {
      if (err) reject(err);
      resolve(match);
    });
  });
};

module.exports.login = async (req, res) => {
  try {
    const user = await userService.findUserByEmail(req.body.email);

    const matchPassword = await comparePassword(
      req.body.password,
      user.password
    );

    if (!matchPassword) {
      return res.status(400).json({
        error: false,
        data: null,
        token: null,
        message: "User credentials didn't matched",
      });
    }
    if (!user.isVerified) {
      return res.status(400).json({
        error: false,
        data: null,
        token: null,
        message: "User email isn't verified",
      });
    }

    const userObj = JSON.parse(JSON.stringify(user));
    delete userObj.password;

    // generate access token
    const token = await jwt.sign(
      {
        id: userObj._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );
    const refresh = await jwt.sign(
      {
        id: userObj._id,
      },
      process.env.REFRESH_SECRET
    );
    const refreshToken = await userService.addToken({ token: refresh });

    return res.status(200).json({
      error: false,
      user: userObj,
      token: token,
      refresh: refreshToken.token,
      message: "login successful",
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      error: e,
      data: null,
      token: null,
      message: "something went wrong",
    });
  }
};

module.exports.logout = async (req, res) => {
  try {
    const token = req.headers.token;
    if (!token) return res.status(401).json("No token found");
    await userService.deleteToken(token);
    return res
      .status(201)
      .json({ error: false, message: "Successfully logout from this device." });
  } catch (error) {
    console.log("error", error);
    res.status(404).json({ error: true, message: "something went wrong." });
  }
};

// user response need to modify
module.exports.refreshToken = async (req, res) => {
  try {
    const token = req.headers.token;
    console.log(token);
    // verify token
    const verified = await jwt.verify(token, process.env.REFRESH_SECRET);

    if (!verified) {
      return res.status(400).json({
        error: true,
        data: null,
        token: null,
        message: "user not authenticated",
      });
    }
    // extract user email
    const user = await userService.findUserByEmail(verified.email);
    // console.log(user);
    delete user.password;
    // create new access token
    const newToken = await jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );
    // send new token to user
    return res.status(200).json({ token: newToken, user });
  } catch (error) {
    console.log("error", error);
    return res.status(404).json("something went wrong.");
  }
};

module.exports.getCurrentUser = async (req, res) => {
  try {
    const user = await userService.findUserById(req.headers.id);
    delete user.password;
    return res.status(200).json({ user });
  } catch (effective_date) {
    console.log(e);
    return res.status(404).json("something went wrong.");
  }
};

module.exports.changePassword = async (req, res) => {
  try {
    if (hashPassword(req.body.currentPass) === req.user.password) {
      const newPassword = await hashPassword(req.body.newPassword);
      const Member = await userService.updatePassword(req.headers._id, newPassword);
      res.status(200).json({
        Member,
      });
    }
  } catch (error) {
    console.log(error);
    return res.status(404).json("something went wrong.");
  }
};

// always remove role and permissions from req body
// remove password, __v to response
module.exports.updateUser = async (req, res) => {
  try {
    const updates = req.body;
    delete updates.role;
    delete updates.permissions;
    const updatedUser = await userService.updateName(req.user._id, updates);

    // remove password, __v to response
    res.status(200).json({
      message: 'Settings updated',
      user: updatedUser,
    });
  } catch (error) {
    console.log(error);
    return res.status(404).json("something went wrong.");
  }
};