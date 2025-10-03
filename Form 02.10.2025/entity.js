export default class Entity{
    createdAt;
    updatedAt;
    constructor(){
        this.createdAt = new Date();
        this.updatedAt = new Date();

    }
}
function updated(){
    this.updated_at = new Date();
}
