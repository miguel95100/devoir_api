const Catway = require('../models/Catway');

exports.index = async (req, res, next) => {
  try {
    const catways = await Catway.find({ status: 'active' }).limit(50);
    res.render('index', { catways });
  } catch (err) {
    next(err);
  }
};

exports.show = async (req, res, next) => {
  try {
    const catway = await Catway.findById(req.params.id);
    if (!catway) return res.status(404).send('Not found');
    res.render('catways/show', { catway });
  } catch (err) {
    next(err);
  }
};
