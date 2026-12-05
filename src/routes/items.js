const router = require('express').Router();
const Item = require('../models/Item');
const Claim = require('../models/Claim');
const { protect } = require('../middleware/auth');

router.get('/', async (req, res, next) => {
  try {
    const { q, category, location, type, status, sort } = req.query;
    const filter = {};
    if (q) filter.$text = { $search: q };
    if (category) filter.category = category;
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (type) filter.type = type;
    if (status) filter.status = status;
    const items = await Item.find(filter).populate('owner','name').sort(sort === 'oldest' ? {eventDate:1} : {createdAt:-1}).limit(100);
    res.json({ count: items.length, items });
  } catch (e) { next(e); }
});
router.get('/:id', async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id).populate('owner','name');
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json({ item });
  } catch (e) { next(e); }
});
router.post('/', protect, async (req, res, next) => {
  try {
    const { title, category, description, location, eventDate, type, imageUrl } = req.body;
    if (!title || !category || !description || !location || !eventDate || !['lost','found'].includes(type))
      return res.status(400).json({ message: 'All required item fields must be supplied' });
    const item = await Item.create({ title, category, description, location, eventDate, type, imageUrl, owner: req.user.id });
    res.status(201).json({ message: 'Listing created', item });
  } catch (e) { next(e); }
});
router.patch('/:id', protect, async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    if (String(item.owner) !== req.user.id && req.user.role !== 'admin') return res.status(403).json({ message: 'Not allowed to edit this listing' });
    const allowed = ['title','category','description','location','eventDate','type','imageUrl','status'];
    allowed.forEach(k => { if (req.body[k] !== undefined) item[k] = req.body[k]; });
    await item.save();
    res.json({ message: 'Listing updated', item });
  } catch (e) { next(e); }
});
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    if (String(item.owner) !== req.user.id && req.user.role !== 'admin') return res.status(403).json({ message: 'Not allowed to delete this listing' });
    await Claim.deleteMany({ item: item.id }); await item.deleteOne();
    res.json({ message: 'Listing deleted' });
  } catch (e) { next(e); }
});
module.exports = router;