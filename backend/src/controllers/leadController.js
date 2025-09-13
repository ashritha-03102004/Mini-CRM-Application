// leadController.js - Placeholder for Mini CRM Application
import Lead from "../models/Lead.js";

export const createLead = async (req, res) => {
  try {
    const { title, description, status, value } = req.body;
    const lead = await Lead.create({
      customerId: req.params.customerId,
      title,
      description,
      status,
      value
    });
    res.status(201).json(lead);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getLeads = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = { customerId: req.params.customerId };
    if (status) filter.status = status;

    const leads = await Lead.find(filter);
    res.json(leads);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.leadId, req.body, { new: true });
    res.json(lead);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteLead = async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.leadId);
    res.json({ message: "Lead deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
