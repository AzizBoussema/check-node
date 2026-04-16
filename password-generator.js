var generator = require('generate-password');

function generateRandomPassword() {
    var password = generator.generate({
        length: 12,
        numbers: true,
        symbols: true,
    });
    
    // 'uEyMTw32v9'
    console.log(password);
}

generateRandomPassword();