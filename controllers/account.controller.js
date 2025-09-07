const { Account } = require("../models");

// Create Account (Admin only)
exports.createAccount = async (req, res) => {
  try {
    const { account_name, website } = req.body;

    const account = await Account.create({
      account_name,
      website: website || null,
      app_secret_token: require("crypto").randomBytes(16).toString("hex"),
      created_by: req.user.user_id,
      updated_by: req.user.user_id
    });

    res.json({ success: true, account });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error: " + err });
  }
};

// Get Accounts (Admin & Normal)
exports.getAccounts = async (req, res) => {
  try {
    const accounts = await Account.findAll();
    res.json({ success: true, accounts });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error: " + err });
  }
};

// Update Account (Admin & Normal)
exports.updateAccount = async (req, res) => {
  try {
    const { id } = req.params;
    const { account_name, website } = req.body;

    const account = await Account.findByPk(id);
    if (!account) return res.status(404).json({ success: false, message: "Account not found" });

    account.account_name = account_name || account.account_name;
    account.website = website || account.website;
    account.updated_by = req.user.user_id;

    await account.save();

    res.json({ success: true, account });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error: " + err });
  }
};

// Delete Account (Admin only)
exports.deleteAccount = async (req, res) => {
  try {
    const { id } = req.params;
    const account = await Account.findByPk(id);
    if (!account) return res.status(404).json({ success: false, message: "Account not found" });

    await account.destroy();
    res.json({ success: true, message: "Account deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error: " + err });
  }
};
