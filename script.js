function encryptMessage() {

    let message = document.getElementById("message").value;
    let key = document.getElementById("key").value;

    if(message === "" || key === ""){
        alert("Please enter message and key");
        return;
    }

    let encrypted = CryptoJS.AES.encrypt(message, key).toString();

    document.getElementById("encryptedOutput").innerText = encrypted;
}
function copyEncrypted(){
    let text = document.getElementById("encryptedOutput").innerText;
    navigator.clipboard.writeText(text);
    alert("encrypted text copied!");
}

function decryptMessage() {

    let encryptedMessage = document.getElementById("encryptedMessage").value;
    let key = document.getElementById("decryptKey").value;

    if(encryptedMessage === "" || key === ""){
        alert("Please enter encrypted message and key");
        return;
    }
function clearFields(){
    document.getElementById("message").value="";
    document.getElementById("key").value="";
    document.getElementById("encryptedOutput").innerText="";
}
    try{

        let bytes = CryptoJS.AES.decrypt(encryptedMessage, key);

        let decrypted = bytes.toString(CryptoJS.enc.Utf8);

        if(decrypted === ""){
            alert("Wrong key or invalid message");
            return;
        }

        document.getElementById("decryptedOutput").innerText = decrypted;

    }
    catch(error){
        alert("Decryption failed");
    }
}