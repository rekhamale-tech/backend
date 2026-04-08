import db from '../config/db.js';

export const submitFeedback = async (req, res) => {
    try {
        const userId = req.user.id;
        const { orderId, rating, comment } = req.body;

        // DB insert here

        res.status(201).json({ message: "Feedback submitted" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};

export const getFeedback = async (req, res) => {
    try {
        const [rows] = await db.execute(
            'SELECT f.*, u.name as user_name FROM feedback f JOIN users u ON f.user_id = u.id ORDER BY f.created_at DESC'
        );
        res.json(rows);
    } catch (error) {
        console.error('Get feedback error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
