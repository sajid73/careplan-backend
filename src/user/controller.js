const userService = require('./user.service');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const verifyController = require('../verify/verify.controller');

module.exports.isAuthenticated = async (req, res, next) => {
  console.log('checking auth', req.headers);
  try {
    const verified = await jwt.verify(
      req.headers.token,
      'secreeeet'
    );

    if (!verified) {
      return res.status(400).json({
        error: true,
        data: null,
        token: null,
        message: 'user not authenticated',
      });
    }
    req.headers.email = verified.data.email;
    next();
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      error: e.message,
      data: undefined,
      token: undefined,
      message: 'something went wrong',
    });
  }
};

const hashPassword = (password, saltRound) => {
  return new Promise((resolve, reject) => {
    bcrypt.hash(password, saltRound, (err, hash) => {
      if (err) reject(err);
      resolve(hash);
    });
  });
};

module.exports.register = async (req, res) => {
  console.log('register user req received..', req.body);
  try {
    const { body } = req;
    const saltRound = 10;
    const existing = await userService.findUserByEmail(req.body.email);
    if (existing) return res.status(201).json({ error: true, message: 'Email already exists..' });
    body.password = await hashPassword(body.password, saltRound);
    const user = await userService.createUser(body);
    const userObj = JSON.parse(JSON.stringify(user));
    delete userObj.password;

    console.log('secreeeet', 'jwt secret');
    const token = await jwt.sign(
      {
        email: userObj.email,
      },
      'secreeeet',
      {
        expiresIn: '1h',
      }
    );
    const refresh = await jwt.sign(
      {
        email: userObj.email,
      },
      'refreshtokensecret',
    );

    const refreshToken = await userService.addToken({ token: refresh });

    // send verification code
    await verifyController.sendVerificationMail(body.email);

    return res.status(200).json({
      error: false,
      token,
      user: userObj,
      refresh: refreshToken.token,
      message: 'registration completed, verify email to confirm.',
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      error: e,
      data: null,
      token: null,
      message: 'something went wrong',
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
    if (!user) return res.status(201).json({ error: true, message: 'user not found' });
    const matchPassword = await comparePassword(
      req.body.password,
      user.password
    );

    if (!matchPassword) {
      return res.status(201).json({
        error: true,
        data: null,
        token: null,
        message: 'User Password didn\'t matched',
      });
    }
    if (!user.isVerified) {
      return res.status(201).json({
        error: false,
        data: null,
        token: null,
        message: 'User email isn\'t verified',
      });
    }

    const userObj = JSON.parse(JSON.stringify(user));
    delete userObj.password;

    // generate access token
    const token = await jwt.sign(
      {
        data: userObj,
      },
      'secreeeet',
      {
        expiresIn: '1h',
      }
    );
    const refresh = await jwt.sign(
      {
        email: userObj.email,
      },
      'refreshtokensecret',
    );
    const refreshToken = await userService.addToken({ token: refresh });

    return res.status(200).json({
      error: false,
      user: userObj,
      token: token,
      refresh: refreshToken.token,
      message: 'login successful',
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      error: e,
      data: null,
      token: null,
      message: 'something went wrong',
    });
  }
};

module.exports.logout = async (req, res) => {
  try {
    const token = req.headers.token;
    if (!token) return res.status(401).json('No token found');
    await userService.deleteToken(token);
    return res.status(201).json({ error: false, message: 'Successfully logout from this device.' });
  } catch (error) {
    console.log('error', error);
    res.status(404).json({ error: true, message: 'something went wrong.' });
  }
};

module.exports.refreshToken = async (req, res) => {
  try {
    const token = req.headers.token;
    console.log(token);
    // verify token
    const verified = await jwt.verify(
      token,
      'refreshtokensecret'
    );

    if (!verified) {
      return res.status(400).json({
        error: true,
        data: null,
        token: null,
        message: 'user not authenticated',
      });
    }
    // extract user email
    const userResponse = await userService.findUserByEmail(verified.email);
    const user = JSON.parse(JSON.stringify(userResponse));
    console.log(user);
    delete user.password;
    // create new access token
    const newToken = await jwt.sign({ email: user.email }, 'secreeeet', { expiresIn: '1h' });
    // send new token to user
    return res.status(200).json({ token: newToken, user });
  } catch (error) {
    console.log('error', error);
    return res.status(404).json('something went wrong.');
  }
};

module.exports.getCurrentUser = async (req, res) => {
  try {
    const userRes = await userService.findUserByEmail(req.headers.email);
    const user = JSON.parse(JSON.stringify(userRes));
    delete user.password;
    return res.status(200).json({ user });
  } catch (error) {
    console.log(error);
    return res.status(404).json('something went wrong.');
  }
};