const express = require('express');
const router = express.Router();

const db = require('../config/db');


// GET TOUS LES PRODUITS
router.get('/getProducts', async (req, res) => {

    try {

        const [rows] = await db.query(
            'SELECT * FROM Produit'
        );

        res.status(200).json(rows);

    } catch (err) {

        console.log("ERREUR MYSQL:");
        console.log(err);

        res.status(500).json({
            error: err.message
        });
    }
});


// GET UN PRODUIT
router.get('/getProduct/:id', async (req, res) => {

    const { id } = req.params;

    try {

        const [rows] = await db.query(
            'SELECT * FROM Produit WHERE id = ?',
            [id]
        );

        if (rows.length === 0) {

            return res.status(404).json({
                message: 'Produit introuvable'
            });
        }

        res.status(200).json(rows[0]);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            error: err.message
        });
    }
});


// AJOUTER UN PRODUIT
router.post('/createProduct', async (req, res) => {

    const {
        description,
        image,
        prix,
        details
    } = req.body;

    try {

        await db.query(
            `INSERT INTO Produit
            (description, image, prix, details)
            VALUES (?, ?, ?, ?)`,
            [description, image, prix, details]
        );

        res.status(201).json({
            message: 'Produit ajouté'
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            error: err.message
        });
    }
});


// MODIFIER UN PRODUIT
router.put('/updateProduct/:id', async (req, res) => {

    const { id } = req.params;

    const {
        description,
        image,
        prix,
        details
    } = req.body;

    try {

        await db.query(
            `UPDATE Produit
             SET description = ?,
                 image = ?,
                 prix = ?,
                 details = ?
             WHERE id = ?`,
            [description, image, prix, details, id]
        );

        res.json({
            message: 'Produit modifié'
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            error: err.message
        });
    }
});


// SUPPRIMER UN PRODUIT
router.delete('/deleteProduct/:id', async (req, res) => {

    const { id } = req.params;

    try {

        await db.query(
            'DELETE FROM Produit WHERE id = ?',
            [id]
        );

        res.json({
            message: 'Produit supprimé'
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            error: err.message
        });
    }
});


module.exports = router;