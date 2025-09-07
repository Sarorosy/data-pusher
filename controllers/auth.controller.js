const { validationResult } = require("express-validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { User, Role, AccountMember, Account } = require("../models");
const logger = require("../utils/logger");

const JWT_SECRET = process.env.JWT_SECRET || "mysecret";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1d";

exports.signup = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

        const { email, password } = req.body;

        // check if user already exists
        const existing = await User.findOne({ where: { email } });
        if (existing) return res.status(400).json({ success: false, message: "Email already registered" });

        // hash password
        const hashed = await bcrypt.hash(password, 10);

        const user = await User.create({ email, password: hashed });

        // Assign default role = Admin
        const role = await Role.findOne({ where: { role_name: "Admin" } });

        // create default account
        const account = await Account.create({
            account_name: `${email}'s Account`,
            app_secret_token: require("crypto").randomBytes(16).toString("hex"),
            created_by: user.user_id,
            updated_by: user.user_id
        });

        // link user to account as Admin
        await AccountMember.create({
            account_id: account.account_id,
            user_id: user.user_id,
            role_id: role.role_id,
            created_by: user.user_id,
            updated_by: user.user_id
        });

        await logger({
            account_id: account.account_id,
            data: { action: "signup", user_email: user.email }
        });



        res.status(201).json({ success: true, message: "User registered successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server error : " + err });
    }
};

exports.login = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

        const { email, password } = req.body;

        const user = await User.findOne({ where: { email } });
        if (!user) return res.status(401).json({ success: false, message: "Invalid credentials" });

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(401).json({ success: false, message: "Invalid credentials" });

        const token = jwt.sign({ user_id: user.user_id, email: user.email }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

        const accountMember = await AccountMember.findOne({ where: { user_id: user.user_id } });
        const account_id = accountMember ? accountMember.account_id : null;

        await logger({
            account_id,
            data: { action: "login", user_email: user.email }
        });

        res.json({ success: true, token });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server error : " + err });
    }
};
