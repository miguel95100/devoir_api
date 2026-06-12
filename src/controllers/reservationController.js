const Reservation = require('../models/Reservation');

exports.index = async (req, res, next) => {
  try {
    const query = {};
    if (req.user && req.user.role !== 'admin') query.user = req.user._id;
    const reservations = await Reservation.find(query).populate('catway');
    res.render('reservations/index', { reservations });
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { catwayId, startDate, endDate } = req.body;
    if (!req.user) return res.redirect('/auth/login');
    const reservation = await Reservation.create({
      user: req.user._id,
      catway: catwayId,
      startDate,
      endDate,
      status: 'pending'
    });
    res.redirect('/reservations');
  } catch (err) {
    next(err);
  }
};
