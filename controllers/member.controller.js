const { AccountMember, User, Role } = require("../models");

// Get Members (read-only for Normal)
exports.getMembers = async (req, res) => {
  try {
    const members = await AccountMember.findAll({
      include: [
        { model: User, attributes: ["user_id", "email"] },
        { model: Role, attributes: ["role_name"] }
      ]
    });
    res.json({ success: true, members });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error: " + err });
  }
};

// Add Member (Admin only)
exports.addMember = async (req, res) => {
  try {
    const { account_id, user_id, role_id } = req.body;

    const member = await AccountMember.create({
      account_id,
      user_id,
      role_id,
      created_by: req.user.user_id,
      updated_by: req.user.user_id
    });

    res.json({ success: true, member });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error: " + err });
  }
};

// Delete Member (Admin only)
exports.removeMember = async (req, res) => {
  try {
    const { id } = req.params;

    const member = await AccountMember.findByPk(id);
    if (!member) return res.status(404).json({ success: false, message: "Member not found" });

    await member.destroy();
    res.json({ success: true, message: "Member removed successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error: " + err });
  }
};
