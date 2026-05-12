const args = process.argv.slice(2);
const inputBookCode = parseInt(args[0]); 
const inputUserId = args[1]; 
function main() {
    const findBook = serviceBook.findBook(inputBookCode);
    const findUser = serviceUser.findUser(inputUserId);

    if (findBook && findUser) {
        console.log("נמצא");
        console.log("ספר:", findBook.bookName);
        console.log("משתמש:", findUser.userName);
        
        if (findBook.category !== findUser.userLovelyBook) {
            console.log(" סוג הספר אינו מתאים להעדפות המשתמש");
            return;
        }

        if (findBook.isTooken === true || findBook.isTooken === 'true') {
            console.log(" הספר כבר מושאל למישהו אחר");
            return;
        }

        if (findUser.isTookBook === true || findUser.isTookBook === 'true') {
            console.log(" המשתמש כבר מחזיק בספר מושאל");
            return;
        }

        findBook.isTooken = true;
        findUser.isTookBook = true;
        
        console.log(`ההשאלה בוצעה בהצלחה! המשתמש ${findUser.userName} שאל את הספר "${findBook.bookName}".`);

    } else {
        console.log("שגיאה- אחד מהאובייקטים לא נמצא");
    }
}

main();