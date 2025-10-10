import Entity from "./entity.js";
export default class MessageRequest extends Entity{
    name;
    surname;
    telefon;
    message;
    dosyaNo;
    tur;
    constructor(_name = "", _surname = "", _message = "", _dosyaNo = "",_telefon="", _tur=""){
        super();
        this.name = _name;
        this.surname = _surname;
        this.telefon = _telefon;
        this.message = _message;
        this.dosyaNo = _dosyaNo;
        this.tur = _tur;
    }
    convertToJSON(){
        return JSON.stringify(this);
    }

    
    
}