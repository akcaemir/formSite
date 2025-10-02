import Entity from "./entity.js";
export default class MessageRequest extends Entity{
    name;
    surname;
    email;
    message;
    dosyaNo;
    constructor(_name = "", _surname = "", _email = "", _message = "", _dosyaNo = "") {
        super();
        this.name = _name;
        this.surname = _surname;
        this.email = _email;
        this.message = _message;
        this.dosyaNo = _dosyaNo;
    }
    convertToJSON(){
        return JSON.stringify(this);
    }

    
    
}