class Book{
    bookId;
    bookName;
    category;
    isTooken;


    constructor(id,name,category){
        this.bookId=id;
        this.bookName=name;
        this.category=category;
        this.isTooken='false';
    }

}

class serviceBook {

    constructor()
    {
        this.bookArr=[];
    }
    findBook(id) {
            return this.bookArr.find(book=>book.bookId=id);

    }
    printBooks(){
        this.bookArr.forech(book=>console.log(book));
    }
    addBook(book){
        this.bookArr.push(book);
    }
    deleteBook(id){
        this.bookArr=this.bookArr.filter(book=>book.bookId!==id);

    }
    updateBook(id,items){
        const book=findBook(id);
        if(book){
            Object.assign(book,items);
        }
        else{
            console.log("לא נמצא ספר זה!");
        }

    }
}