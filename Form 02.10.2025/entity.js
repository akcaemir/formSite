export default class Entity{
    createdAt;
    updatedAt;
    id;
    constructor(){
        this.id = Math.floor(Math.random() * 1000000);
        this.createdAt = new Date();
        this.updatedAt = new Date();

    }
}
function updated(){
    this.updated_at = new Date();
}
