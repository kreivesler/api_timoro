const rateLimit = require('express-rate-limit')
const RedisStore = require('rate-limit-redis')
const { redisClient } = require('../config/redis.config')

const redisStore = new RedisStore({ 
    sendCommand: (...args)=> redisClient.sendCommand(args)
})

const loginLimiter = rateLimit({
    store: redisStore,
    windowMs: 15 * 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: "Muitas tentativas de login. tente novamante mais tarde."
})

const searchLimiter = rateLimit({
    store: redisStore,
    windowMs: 60 * 1000,
    max: 60,
    standardHeaders: true,
    legacyHeaders: false
})

const createLimiter = rateLimit({
    store: redisStore,
    windowMs: 60 * 1000,
    max: 20
})

const applyLimiter = rateLimit({
    store: redisStore,
    windowMs: 60 * 1000,
    max: 10
})

module.exports = { loginLimiter, searchLimiter, createLimiter, applyLimiter }