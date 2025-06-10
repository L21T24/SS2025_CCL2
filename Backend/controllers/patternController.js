function getPatterns (res, req, next){
    patternModel.js.getPatterns()
        .then(patterns => res.render('patterns', {patterns}))
        .catch(err => res.sendStatus(500)
    )
}

module.exports = {
    getPatterns,
}