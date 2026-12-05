const router = require('express').Router();
const Claim = require('../models/Claim');
const Item = require('../models/Item');
const { protect, adminOnly } = require('../middleware/auth');

router.post('/', protect, async (req, res, next) => {
  try {
    const { itemId, message, proof } = req.body;
    if (!itemId || !message) return res.status(400).json({ message: 'itemId and claim message are required' });
    const item = await Item.findById(itemId);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    if (String(item.owner) === req.user.id) return res.status(400).json({ message: 'You cannot claim your own listing' });
    if (item.status !== 'open') return res.status(409).json({ message: 'This item is not open for claims' });
    const claim = await Claim.create({ item: itemId, claimant: req.user.id, message, proof });
    res.status(201).json({ message: 'Claim submitted', claim });
  } catch (e) { if (e.code === 11000) return res.status(409).json({message:'You already submitted a claim for this item'}); next(e); }
});
router.get('/mine', protect, async (req, res, next) => {
  try { res.json({ claims: await Claim.find({ claimant: req.user.id }).populate('item').sort({createdAt:-1}) }); }
  catch (e) { next(e); }
});
router.get('/received', protect, async (req, res, next) => {
  try {
    const ids = (await Item.find({ owner: req.user.id }).select('_id')).map(x => x.id);
    res.json({ claims: await Claim.find({ item: { $in: ids } }).populate('item').populate('claimant','name email').sort({createdAt:-1}) });
  } catch (e) { next(e); }
});
router.patch('/:id/review', protect, async (req, res, next) => {
  try {
    const claim = await Claim.findById(req.params.id).populate('item');
    if (!claim) return res.status(404).json({ message: 'Claim not found' });
    const isOwner = String(claim.item.owner) === req.user.id;
    if (!isOwner && req.user.role !== 'admin') return res.status(403).json({ message: 'Only listing owner or admin can review this claim' });
    if (!['approved','rejected'].includes(req.body.status)) return res.status(400).json({ message: 'Status must be approved or rejected' });
    claim.status = req.body.status; claim.reviewedBy = req.user.id; await claim.save();
    if (claim.status === 'approved') { claim.item.status = 'returned'; await claim.item.save(); }
    res.json({ message: 'Claim reviewed', claim });
  } catch (e) { next(e); }
});
module.exports = router;