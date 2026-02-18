// Cookie-based authentication (no JWT)
exports.verifyToken = (req, res, next) => {
    const userCookie = req.cookies.user;
    try {
        if (!userCookie) {
            return res.json({
                success: false,
                message: "You are not authenticated!"
            })
        }

        // Parse user data from cookie
        const user = JSON.parse(userCookie)

        if (!user || !user.id) {
            return res.json({
                success: false,
                message: "Invalid session! Please login again."
            })
        }

        // Attach user to request object
        req.user = user

        next()

    } catch (error) {
        res.json({
            success: false,
            message: error.message || "Server Error"
        })
    }
}