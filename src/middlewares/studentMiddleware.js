const checkBody = (req, res, next) => {
    const {name,course,age} = req.body;

    if(!name || !course || !age){
        return res.status(400).json({ error: "please provide all the fields" });
    }

    next();
}

module.exports = {checkBody};