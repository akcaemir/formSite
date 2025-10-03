import Entity from "./entity.js";
export default class MessageRequest extends Entity{
    name;
    surname;
    email;
    message;
    dosyaNo;
    tur;
    constructor(_name = "", _surname = "", _email = "", _message = "", _dosyaNo = "", _tur =1){
        super();
        this.name = _name;
        this.surname = _surname;
        this.email = _email;
        this.message = _message;
        this.dosyaNo = _dosyaNo;
        this.tur = _tur;
    }
    convertToJSON(){
        return JSON.stringify(this);
    }

    
    
}