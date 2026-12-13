const express = require('express');
const router = express.Router();
const Snippet = require('../models/Snippet');

const VALID_OBJECT_ID_RE = /^[0-9a-fA-F]{24}$/;
const isValidObjectId = (id) => VALID_OBJECT_ID_RE.test(id);
const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

router.get('/', async (req, res, next) => {
  try {
    const { search, language, favorite } = req.query;
    const query = {};
    if (language && language !== 'All') {
      if (['JavaScript', 'Python', 'SQL', 'Bash', 'Other'].includes(language)) {
        query.language = language;
      }
    }
    if (favorite === 'true') {
      query.isFavorite = true;
    }
    if (search) {
      const safeSearch = escapeRegex(search);
      query.$or = [
        { title: { $regex: safeSearch, $options: 'i' } },
        { tags: { $regex: safeSearch, $options: 'i' } }
      ];
    }
    const snippets = await Snippet.find(query).sort({ createdAt: -1 });
    res.json({ success: true, data: snippets });
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const { title, language, code, description, tags } = req.body;
    if (!title || !code) return res.status(400).json({ success: false, message: 'Title and Code required' });
    if (title.length > 200) return res.status(400).json({ success: false, message: 'Title max 200 characters' });
    if (code.length > 5000) return res.status(400).json({ success: false, message: 'Code max 5000 characters' });
    if (description && description.length > 2000) return res.status(400).json({ success: false, message: 'Description max 2000 characters' });
    const langEnum = ['JavaScript', 'Python', 'SQL', 'Bash', 'Other'];
    if (!langEnum.includes(language)) return res.status(400).json({ success: false, message: 'Invalid language' });
    const formattedTags = Array.isArray(tags) ? tags : typeof tags === 'string' && tags.trim() ? tags.split(',').map(t => t.trim()).filter(Boolean) : [];
    const snippet = await Snippet.create({ title, language, code, description: description || '', tags: formattedTags });
    res.status(201).json({ success: true, data: snippet });
  } catch (err) { next(err); }
});

router.patch('/:id/favorite', async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid ID format' });
    const snippet = await Snippet.findById(req.params.id);
    if (!snippet) return res.status(404).json({ success: false, message: 'Not found' });
    snippet.isFavorite = !snippet.isFavorite;
    await snippet.save();
    res.json({ success: true, data: snippet });
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid ID format' });
    const snippet = await Snippet.findByIdAndDelete(req.params.id);
    if (!snippet) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, message: 'Deleted' });
  } catch (err) { next(err); }
});

module.exports = router;
