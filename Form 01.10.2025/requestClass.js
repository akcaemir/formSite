import Entity from "./entity.js";
export default class messageRequest extends Entity{
    constructor(_name = "", _surname = "", _email = "", _message = "",_answerStatus = 0){
        this.name = _name;
        this.surname = _surname;
        this.email = _email;
        this.message = _message;
    }
    convertToJSON(){
        return JSON.stringify(this);
    }

    
    
}