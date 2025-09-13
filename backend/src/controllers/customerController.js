// customerController.js - Placeholder for Mini CRM Application
import Customer from "../models/Customer.js";
import Lead from "../models/Lead.js";

export const createCustomer = async (req, res) => {
  try {
    const { name, email, phone, company } = req.body;
    const customer = await Customer.create({ name, email, phone, company, ownerId: req.user._id });
    res.status(201).json(customer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getCustomers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = "" } = req.query;
    const query = {
      $or: [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } }
      ]
    };
    const customers = await Customer.find(query)
      .skip((page - 1) * limit)
      .limit(parseInt(limit));
    const total = await Customer.countDocuments(query);

    res.json({ customers, total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });

    const leads = await Lead.find({ customerId: customer._id });
    res.json({ customer, leads });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(customer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteCustomer = async (req, res) => {
  try {
    await Customer.findByIdAndDelete(req.params.id);
    res.json({ message: "Customer deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
