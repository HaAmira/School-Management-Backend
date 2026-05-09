const { pool } = require('../config/db');

// Helper function to calculate distance using Haversine formula
const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const toRad = (value) => (value * Math.PI) / 180;
    
    const R = 6371; // Radius of Earth in kilometers
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    
    const a = 
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * 
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
        
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    
    return distance; // Distance in km
};

// @desc    Add a new school
// @route   POST /addSchool
const addSchool = async (req, res) => {
    try {
        const { name, address, latitude, longitude } = req.body;

        // Validation
        if (!name || typeof name !== 'string' || name.trim() === '') {
            return res.status(400).json({ error: 'Name is required and must be a valid string' });
        }
        if (!address || typeof address !== 'string' || address.trim() === '') {
            return res.status(400).json({ error: 'Address is required and must be a valid string' });
        }
        
        // Parse latitude and longitude as floats in case they are sent as strings
        const lat = parseFloat(latitude);
        const lng = parseFloat(longitude);

        if (isNaN(lat) || lat < -90 || lat > 90) {
            return res.status(400).json({ error: 'Latitude is required and must be a valid number between -90 and 90' });
        }
        if (isNaN(lng) || lng < -180 || lng > 180) {
            return res.status(400).json({ error: 'Longitude is required and must be a valid number between -180 and 180' });
        }

        // Insert into database
        const query = 'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)';
        const [result] = await pool.query(query, [name.trim(), address.trim(), lat, lng]);

        res.status(201).json({
            message: 'School added successfully',
            school: {
                id: result.insertId,
                name: name.trim(),
                address: address.trim(),
                latitude: lat,
                longitude: lng
            }
        });

    } catch (error) {
        console.error('Error in addSchool:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

// @desc    List all schools sorted by proximity
// @route   GET /listSchools?latitude=x&longitude=y
const listSchools = async (req, res) => {
    try {
        const { latitude, longitude } = req.query;

        // Parse user coordinates
        const userLat = parseFloat(latitude);
        const userLng = parseFloat(longitude);

        if (isNaN(userLat) || userLat < -90 || userLat > 90) {
            return res.status(400).json({ error: 'Please provide a valid latitude in query parameters' });
        }
        if (isNaN(userLng) || userLng < -180 || userLng > 180) {
            return res.status(400).json({ error: 'Please provide a valid longitude in query parameters' });
        }

        // Fetch all schools from the database
        const query = 'SELECT * FROM schools';
        const [schools] = await pool.query(query);

        // Calculate distance and sort
        const sortedSchools = schools.map(school => {
            const distance = calculateDistance(userLat, userLng, school.latitude, school.longitude);
            return { ...school, distance };
        }).sort((a, b) => a.distance - b.distance);

        res.status(200).json({
            count: sortedSchools.length,
            schools: sortedSchools
        });

    } catch (error) {
        console.error('Error in listSchools:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = {
    addSchool,
    listSchools
};
