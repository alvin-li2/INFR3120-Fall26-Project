let mongoose = require('mongoose');
let passportLocalMongoose = require('passport-local-mongoose').default;
const { MissingPasswordError } = require('passport-local-mongoose/dist/lib/errors');

let User = mongoose.Schema({
    username:
    {
        type: String,
        default: "",
        trim: true,
        required: "Username is required"
    },
    email:
    {
        type: String,
        default: "",
        trim: true,
        required: "Email is required"
    },
    displayName:
    {
        type: String,
        default: "",
        trim: true,
        required: "Display is required"
    },
    created:
    {
        type: Date,
        default: Date.now
    },
    updated:
    {
        type: Date,
        default: Date.now
    },
},
    {
        Collection: 'user'
    })

let options = ({ MissingPasswordError: 'Wrong or Missing Password' })
User.plugin(passportLocalMongoose, options);
module.exports.User = mongoose.model('User', User);