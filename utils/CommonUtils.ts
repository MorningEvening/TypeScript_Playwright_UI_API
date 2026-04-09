
import cryptoJs from 'crypto-js'

export default class CommonUtils {

    private secretKey:string;

    constructor(){
        this.secretKey = process.env.SECRET_KEY ? process.env.SECRET_KEY : "";
    }
    
    public encryptData(data:string){
        const encryptedData =  cryptoJs.AES.encrypt(data,this.secretKey).toString();
        console.log("process.env.SECRET_KEY and Encryted data ", this.secretKey, encryptedData);    
        return encryptedData;
    }

    public decryptData(encData:string){
        const decryptData = cryptoJs.AES.decrypt(encData,this.secretKey).toString(cryptoJs.enc.Utf8);
        console.log("Decryted Data ", decryptData)
    }
}