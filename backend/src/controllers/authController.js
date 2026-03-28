const {
  verifyCredentials,
  createAccessToken
} = require('../services/authService');

const login = async (req, res) => {
  try {
    const { uname, pass, password } = req.body || {};
    const rawPassword = password || pass;

    if (!uname || !rawPassword) {
      return res.status(400).json({ message: 'uname and password are required' });
    }

    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      return res.status(500).json({ message: 'Missing JWT_SECRET' });
    }

    const result = await verifyCredentials({ uname, password: rawPassword });
    if (!result.ok) {
      return res.status(result.code).json({ message: result.message });
    }

    const token = createAccessToken({
      employee: result.employee,
      jwtSecret
    });

    return res.json({
      token,
      uname: result.employee.uname,
      Employeename: result.employee.Employeename
    });
  } catch (err) {
    return res.status(500).json({ message: 'Login failed', error: err.message });
  }
};

module.exports = { login };
