const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Library Contract", function () {
  let Library, library, owner, addr1;

  beforeEach(async function () {
    [owner, addr1] = await ethers.getSigners();
    Library = await ethers.getContractFactory("Library");
    library = await Library.deploy();
    await library.waitForDeployment();
  });

  describe("Add a Book", function () {
    it("Should emit AddBook event", async function () {
      await expect(library.addBook("Clean Code", 2008, "Robert C. Martin", false))
        .to.emit(library, "AddBook")
        .withArgs(owner.address, 0);
    });
  });

  describe("Get Books", function () {
    it("Should return the correct unfinished books", async function () {
      await library.addBook("Book 1", 2020, "Author A", false);
      await library.addBook("Book 2", 2021, "Author B", true);

      const unfinished = await library.getUnFinishedBooks();
      expect(unfinished.length).to.equal(1);
      expect(unfinished[0].name).to.equal("Book 1");
    });

    it("Should return the correct finished books", async function () {
      await library.addBook("Book 1", 2020, "Author A", false);
      await library.addBook("Book 2", 2021, "Author B", true);

      const finished = await library.getFinishedBooks();
      expect(finished.length).to.equal(1);
      expect(finished[0].name).to.equal("Book 2");
    });
  });

  describe("Set Finished", function () {
    it("Should emit SetFinished event", async function () {
      await library.addBook("Clean Code", 2008, "Robert C. Martin", false);

      await expect(library.setFinished(0, true))
        .to.emit(library, "SetFinished")
        .withArgs(0, true);

      const finished = await library.getFinishedBooks();
      expect(finished.length).to.equal(1);
    });

    it("Should revert if non-owner tries to update", async function () {
      await library.addBook("Clean Code", 2008, "Robert C. Martin", false);

      await expect(
        library.connect(addr1).setFinished(0, true)
      ).to.be.revertedWith("Not book owner");
    });
  });
});