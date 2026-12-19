const Incident = require('../models/Incident.model');
const mongoose = require('mongoose');


// 1. नवीन इन्सिडेंट सेव्ह करण्यासाठी (POST)
const createIncident = async (req, res) => {
    try {
        const { title, description, serviceName, severity } = req.body;

        const newIncident = await Incident.create({
            title,
            description,
            serviceName,
            severity,
        });

        res.status(201).json({
            success: true,
            data: newIncident,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// 2. सर्व इन्सिडेंट्स पाहण्यासाठी (GET)
const getAllIncidents = async (req, res) => {
    try {
        const incidents = await Incident.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: incidents.length,
            data: incidents,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// 3. Incident अपडेट करण्यासाठी (PATCH /api/incidents/:id)
const updateIncident = async (req, res) => {
  try {
    const { id } = req.params;

    // चुकीचा MongoDB ID असेल तर आधीच 400 एरर द्या
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid Incident ID format',
      });
    }

    const updatedIncident = await Incident.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,           // जुना नाही, तर अपडेट झालेला नवीन डेटा परत द्या
        runValidators: true, // अपडेट करतानाही Schema चे enum नियम तपासा
      }
    );

    if (!updatedIncident) {
      return res.status(404).json({
        success: false,
        message: 'Incident not found',
      });
    }

    res.status(200).json({
      success: true,
      data: updatedIncident,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// 4. Incident डिलीट करण्यासाठी (DELETE /api/incidents/:id)
const deleteIncident = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid Incident ID format',
      });
    }

    const deletedIncident = await Incident.findByIdAndDelete(id);

    if (!deletedIncident) {
      return res.status(404).json({
        success: false,
        message: 'Incident not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Incident deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createIncident,
  getAllIncidents,
  updateIncident,
  deleteIncident,
};
