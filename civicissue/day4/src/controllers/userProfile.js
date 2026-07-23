const getProfile = async (req, res) => {
  try {
    const user = req.result;

    res.status(200).json({
      _id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      emailId: user.emailId,
      role: user.role,
      status: user.status
    });

  } catch (err) {
    res.status(500).send("Error: " + err.message);
  }
};

module.exports = { getProfile };