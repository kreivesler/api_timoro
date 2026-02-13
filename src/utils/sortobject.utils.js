module.exports = function sortObject(obj){
    return Object.keys(obj).sort().reduce((acc, key) => { 
        acc[key] = obj[key] 
        return acc 
    }, {})
}