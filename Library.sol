// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Library {
    event AddBook(address recipient, uint256 bookId);
    event SetFinished(uint256 bookId, bool finished);

    struct Book {
        uint256 id;
        string name;
        uint256 year;
        string author;
        bool finished;
    }

    Book[] private bookList;
    mapping(uint256 => address) public bookToOwner;

    function addBook(string memory name, uint256 year, string memory author, bool finished) external {
        uint256 bookId = bookList.length;
        bookList.push(Book(bookId, name, year, author, finished));
        bookToOwner[bookId] = msg.sender;
        emit AddBook(msg.sender, bookId);
    }

    function setFinished(uint256 bookId, bool finished) external {
        require(bookId < bookList.length, "Invalid book ID");
        require(bookToOwner[bookId] == msg.sender, "Not book owner");
        bookList[bookId].finished = finished;
        emit SetFinished(bookId, finished);
    }

    function getFinishedBooks() external view returns (Book[] memory) {
        uint256 count = 0;
        for (uint256 i = 0; i < bookList.length; i++) {
            if (bookList[i].finished) {
                count++;
            }
        }

        Book[] memory result = new Book[](count);
        uint256 index = 0;
        for (uint256 i = 0; i < bookList.length; i++) {
            if (bookList[i].finished) {
                result[index] = bookList[i];
                index++;
            }
        }
        return result;
    }

    function getUnFinishedBooks() external view returns (Book[] memory) {
        uint256 count = 0;
        for (uint256 i = 0; i < bookList.length; i++) {
            if (!bookList[i].finished) {
                count++;
            }
        }

        Book[] memory result = new Book[](count);
        uint256 index = 0;
        for (uint256 i = 0; i < bookList.length; i++) {
            if (!bookList[i].finished) {
                result[index] = bookList[i];
                index++;
            }
        }
        return result;
    }
}