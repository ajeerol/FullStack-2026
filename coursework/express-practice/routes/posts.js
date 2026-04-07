import express from 'express';
import { getPosts, getPost, createPost, updatePost, deletePost } from '../controllers/postController.js'
const router = express.Router();


// Get all posts - Noudetaan kaikki postaukset
router.get('/', getPosts);


// Get single post - Noudetaan yksittäinen postaus
router.get('/:id', getPost);

// Create new post - Luodaan uusi postaus
router.post('/', createPost);


// Update Post - Päivitetään postaus
router.put('/:id', updatePost);


// Delete post - Poistetaan postaus
router.delete('/:id', deletePost);

export default router;
