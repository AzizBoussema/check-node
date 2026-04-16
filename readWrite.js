// Importer le fs: file system
const fs = require('fs')

// creation de fichier (write)
fs.writeFile("welcome.txt", "Hello Node", (err)=> {
    if (err) {
        console.log(err);
        return;
    }
    console.log('Fichier créé!');
    
    // lecture du fichier welcome.txt dans la console (read)
    fs.readFile('./welcome.txt', "utf-8", (err, data) => {
        err ? console.log(err): console.log(data)
    });
});