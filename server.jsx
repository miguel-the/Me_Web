import { Comments } from './app/Comments.jsx';
import express from 'express';
import { renderToString } from 'react-dom/server';
import Database from 'better-sqlite3';

import { Items } from './app/Items.jsx';
import { ItemView } from './app/ItemView.jsx';

// Port configuration for Render and Codespaces
const PORT = process.env.PORT || 8080;

// Database
const db = new Database('shopping.sqlite');

// Express server
const app = express();

// Serve static files and website directories
app.use(express.static('static'));
app.use('/pages', express.static('pages'));
app.use('/assests', express.static('assests'));
app.use('/assets', express.static('assets'));

// Process HTML forms
app.use(express.urlencoded({ extended: false }));

// Render JSX as HTML
function send(res, element) {
    res.send('<!DOCTYPE html>' + renderToString(element));
}

// HTML homepage
app.get(['/', '/index.html'], (req, res) => {
    res.sendFile('index.html', { root: process.cwd() });
});

// Shopping page
app.get('/items', (req, res) => {
    const items = db.prepare(
        'SELECT * FROM item'
    ).all();

    send(res, <Items items={items} />);
});

// Individual item page
app.get('/item_view/:item_id', (req, res) => {
    const itemId = parseInt(req.params.item_id);

    const item = db.prepare(
        'SELECT * FROM item WHERE id = ?'
    ).get(itemId);

    if (!item) {
        return res.status(404).send('No such item.');
    }

    const reviews = db.prepare(
        'SELECT * FROM review WHERE item_id = ?'
    ).all(itemId);

    send(res, <ItemView item={item} reviews={reviews} />);
});

// Submit a review
app.post('/item_view/:item_id', (req, res) => {
    const itemId = parseInt(req.params.item_id);

    const author = req.body.author?.trim();
    const content = req.body.content?.trim();

    if (!author || !content) {
        return res.redirect(
            `/item_view/${itemId}?error=${encodeURIComponent('blank error')}`
        );
    }

    const result = db.prepare(
        'INSERT INTO review (item_id, author, content) VALUES (?, ?, ?)'
    ).run(itemId, author, content);

    console.log(result);

    res.redirect(`/item_view/${itemId}`);
});

// Start the server
// Display comments for a specific page
app.get('/comments/:page_id', (req, res) => {
    const pageId = req.params.page_id;

    const comments = db.prepare(
        'SELECT * FROM comment WHERE page_id = ? ORDER BY id DESC'
    ).all(pageId);

    send(res, <Comments pageId={pageId} comments={comments} />);
});

// Submit a comment for a specific page
app.post('/comments/:page_id', (req, res) => {
    const pageId = req.params.page_id;
    const author = req.body.author?.trim();
    const content = req.body.content?.trim();

    if (!author || !content) {
        return res.redirect(`/comments/${encodeURIComponent(pageId)}`);
    }

    db.prepare(
        'INSERT INTO comment (page_id, author, content) VALUES (?, ?, ?)'
    ).run(pageId, author, content);

    res.redirect(`/comments/${encodeURIComponent(pageId)}`);
});
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
});