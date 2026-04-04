import crypto from 'crypto';

/*
// creates hash
const hash = crypto.createHash('sha256');

// hashes the string
hash.update('password2345');

// gets the hash
console.log(hash.digest('hex'));

// randomBytes() - can be used to userID:s for instance
crypto.randomBytes(16, (err, buff) => {
    if (err) throw err;
    console.log(buff.toString('hex'))
});*/


const algorithm = 'aes-256-cbc';
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

// message encryption
const cipher = crypto.createCipheriv(algorithm, key, iv);
let encrypted = cipher.update('Hi, this is a encrypted message', 'utf8', 'hex');
encrypted += cipher.final('hex');
console.log(encrypted);

// message decryption
const decipher = crypto.createDecipheriv(algorithm, key, iv);
let decrypted = decipher.update(encrypted, 'hex', 'utf8');
decrypted += decipher.final('utf8');
console.log(decrypted);
