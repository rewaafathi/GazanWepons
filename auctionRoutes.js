const express = require('express');
const router = express.Router();
const Auction = require('../models/Auction');
const auth = require('../middleware/auth');

// @route   GET /api/auctions
// @desc    Get all auctions
// @access  Public
router.get('/', async (req, res) => {
  try {
    const auctions = await Auction.find()
      .populate('product')
      .populate('highestBidder', 'name email');
    res.json(auctions);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST /api/auctions
// @desc    Create auction
// @access  Private
router.post('/', auth, async (req, res) => {
  const { product, startingPrice, endTime } = req.body;

  try {
    const newAuction = new Auction({
      product,
      startingPrice,
      currentBid: startingPrice,
      endTime,
    });

    const auction = await newAuction.save();
    res.json(auction);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST /api/auctions/:id/bid
// @desc    Place bid
// @access  Private
router.post('/:id/bid', auth, async (req, res) => {
  const { amount } = req.body;

  try {
    const auction = await Auction.findById(req.params.id);

    if (!auction) {
      return res.status(404).json({ message: 'Auction not found' });
    }

    if (!auction.isActive) {
      return res.status(400).json({ message: 'Auction is not active' });
    }

    if (amount <= auction.currentBid) {
      return res.status(400).json({ message: 'Bid must be higher than current bid' });
    }

    // Update auction
    auction.currentBid = amount;
    auction.highestBidder = req.user.id;
    auction.bids.push({
      bidder: req.user.id,
      amount,
    });

    await auction.save();
    res.json(auction);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
