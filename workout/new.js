let data="old data";
class user{
    constructor(name,email){
        this.name=name;
        this.email=email;
     }
     viewdata(){
        console.log("data" , data);
     }
}
class admin extends user{
    constructor(name,email){
        super(name,email);
    }
    editdata(){
        data="new data";
    }
}
let sukumar = new user("sukumar" , "sukumarparida77@gmail.com");
let admin1 = new admin("admin" ,"admin@gmail.com");