const express = require('express');
const router = express.Router();
const pool = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const sendEmail = require('../utils/sendEmail');

function authRequired(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.replace('Bearer ', '');
  try {
    req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
    next();
  } catch {
    res.status(401).json({ message: 'Unauthorised' });
  }
}

router.post('/signin', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Add email and password.' });
    }

    const [users] = await pool.query(
      'SELECT id, full_name, email, about_you, location, password, created_at FROM users WHERE email = ?',
      [email],
    );

    if (users.length === 0) {
      return res.status(401).json({ message: 'Incorrect email or password.' });
    }

    const user = users[0];

    const correctPassword = await bcrypt.compare(password, user.password);
    if (!correctPassword) {
      return res.status(401).json({ message: 'Incorrect email or password.' });
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: '1d',
    });

    res.status(200).json({
      token,
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        about_you: user.about_you,
        location: user.location,
        createdAt: user.created_at,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: 'Database error',
    });
  }
});

router.post('/signup', async (req, res) => {
  try {
    const { full_name, email, location, password } = req.body;

    if (!full_name || !email || !location || !password) {
      return res.status(400).json({ message: 'Please complete all fields.' });
    }

    const hash = await bcrypt.hash(password, 10);

    const [result] = await pool.query(
      'INSERT INTO users (full_name, email, location, password) VALUES (?, ?, ?, ?)',
      [full_name, email, location, hash],
    );

    await sendEmail({
      to: email,
      subject: 'Welcome to your Bookie account!',
      html: `
    <h2>Hello ${full_name}!</h2>
    <p>Your registration was successful.</p>
    <p>Thank you for choosing us!</p>
    <br />
    <p>Best regards,<br />Bookie.</p>
  `,
    });

    res.status(201).json({
      message: 'User created successfully',
      userId: result.insertId,
      full_name,
      email,
      location,
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Email already in use.' });
    }
    console.error(error);
    res.status(500).json({ message: 'Error creating user' });
  }
});

router.post('/forgot-password', async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    if (!email) {
      return res
        .status(400)
        .json({ message: 'Please enter your email address.' });
    }

    const [users] = await pool.query(
      'SELECT id, full_name, email FROM users WHERE email = ?',
      [email],
    );

    const genericMessage =
      'If an account exists for this email, we sent a temporary password.';

    if (users.length === 0) {
      return res.status(200).json({ message: genericMessage });
    }

    const user = users[0];
    const tempPassword = crypto.randomBytes(6).toString('base64url');
    const hash = await bcrypt.hash(tempPassword, 10);

    await pool.query('UPDATE users SET password = ? WHERE id = ?', [
      hash,
      user.id,
    ]);

    await sendEmail({
      to: user.email,
      subject: 'Your temporary password',
      html: `
    <h2>Hello ${user.full_name}!</h2>
    <p>Your temporary password is: ${tempPassword}</p>
    <br />
    <p>Best regards,<br />Bookie.</p>
  `,
    });

    res.status(200).json({ message: genericMessage });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: 'Database error',
    });
  }
});

router.get('/profile', authRequired, async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, full_name, email, location, about_you, created_at FROM users WHERE id = ?',
      [req.userId],
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: 'User does not exist' });
    }
    const u = rows[0];
    res.json({
      id: u.id,
      full_name: u.full_name,
      email: u.email,
      location: u.location,
      about_you: u.about_you,
      createdAt: u.created_at,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Database error' });
  }
});

router.put('/profile', authRequired, async (req, res) => {
  try {
    const full_name = req.body.full_name?.trim();
    const email = req.body.email?.trim().toLowerCase();
    const location = req.body.location?.trim();
    const about_you = req.body.about_you?.trim() ?? '';
    const { password, currentPassword } = req.body;

    if (!full_name || !email || !location) {
      return res.status(400).json({ message: 'Please complete all fields.' });
    }

    let newHash = null;
    if (password) {
      if (password.length < 8) {
        return res
          .status(400)
          .json({ message: 'Password must have at least 8 characters.' });
      }
      if (!currentPassword) {
        return res
          .status(400)
          .json({ message: 'Enter your current password.' });
      }
      const [rows] = await pool.query(
        'SELECT password FROM users WHERE id = ?',
        [req.userId],
      );
      const ok = await bcrypt.compare(currentPassword, rows[0].password);
      if (!ok) {
        return res
          .status(401)
          .json({ message: 'Current password is incorrect.' });
      }
      newHash = await bcrypt.hash(password, 10);
    }

    const [result] = await pool.query(
      'UPDATE users SET full_name = ?, email = ?, about_you = ?, location = ? WHERE id = ?',
      [full_name, email, about_you, location, req.userId],
    );
    if (newHash) {
      await pool.query('UPDATE users SET password = ? WHERE id = ?', [
        newHash,
        req.userId,
      ]);
    }

    const [rows] = await pool.query(
      'SELECT id, full_name, email, location, about_you, created_at FROM users WHERE id = ?',
      [req.userId],
    );
    const u = rows[0];
    res.status(200).json({
      id: u.id,
      full_name: u.full_name,
      email: u.email,
      location: u.location,
      about_you: u.about_you,
      createdAt: u.created_at,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Database error' });
  }
});

module.exports = router;
