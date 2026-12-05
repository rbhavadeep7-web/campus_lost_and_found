const router = require('express').Router();
const User = require('../models/User');
const Item = require('../models/Item');
const Claim = require('../models/Claim');
const { protect, adminOnly } = require('../middleware/auth');
router.use(protect, adminOnly);
router.get('/stats', async (_req, res, next) => {
  try {
    const [users, items, claims, openItems, pendingClaims, returnedItems] = await Promise.all([
      User.countDocuments(), Item.countDocuments(), Claim.countDocuments(),
      Item.countDocuments({status:'open'}), Claim.countDocuments({status:'pending'}), Item.countDocuments({status:'returned'})
    ]);
    res.json({ users, items, claims, openItems, pendingClaims, returnedItems });
  } catch (e) { next(e); }
});
router.get('/items', async (_req,res,next) => { try { res.json({items:await Item.find().populate('owner','name email').sort({createdAt:-1})}); } catch(e){next(e);} });
router.delete('/items/:id', async (req,res,next) => { try { await Claim.deleteMany({item:req.params.id}); const item=await Item.findByIdAndDelete(req.params.id); if(!item)return res.status(404).json({message:'Item not found'}); res.json({message:'Item removed'}); } catch(e){next(e);} });
module.exports = router;