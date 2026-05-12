class user{

constructor(id,name,book){
    this.userId=id;
    this.userName=name;
    this.userLovelyBook=book;
    this.isTookBook='false';
}

}
class serviceUser {

    constructor()
    {
        this.userArr=[];
    }
    findUser(id) {
            return this.userArr.find(user=>user.userId===id);

    }
    printUsers(){
        this.userArr.forEach(user=>console.log(user));
    }
    addUser(user){
        this.userArr.push(user);
    }
    deleteUser(id){
        this.userArr=this.userArr.filter(user=>user.userId!==id);

    }  

}
