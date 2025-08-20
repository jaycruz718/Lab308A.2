// Part 1: Humble Beginnings
// Let's model a simple adventurer with basic properties such as shealth and an inventory.
// We will call the adventurer "Robin".
/* const adventurer = {
    name: "Robin",
    health: 10,
    inventory: ["sword", "potion", "artifact", "shield"]
    
} */
// console.log(adventurer.inventory); 

// From the adventurer object, we can access Robin's inventory using a combination of dot notation and square bracket syntax. For example, we coud find a sword at adventurer.inventory[0].

// console.log(`Robin is holding a ${adventurer.inventory[3]}.`);

// Nested arrays are useful, but so are nested objects. Let's give Robin a companion to travel with = a furry friend they call "Leo".
const adventurer = {
    name: "Robin",
    health: 10,
    inventory: ["sword", "potion", "artifact"],
    companion: {
        name: "Leo",
        type: "Cat"
    }
}

// Next, give Robin's feline friend a friend of his own:
// Add a "companion" sub-onject to "Leo" with the following properties:
// // The companion's name is "Frank".
// // The companion's type is "Flea".
// // The companion has its own belongings, which includes a small hat and sunglasses.

// Part 2: Class Fantasy
// Start with a Character class, which will define generic character entities. Robin and their companions all have a name, so the Character class should definitely include name as one of it properties. At this stage, we will also make the decision that every character should have health (which we will standardize to a maximum of 100 and an inventory (even if the inventory is empty.))
//Here is what the basic Character class looks like so far, including a constructor function that allows us to create a new character with whatever name we would like:

class Character {
  constructor(name, type = "Adventurer") {
    this.name = name;
    this.type = type;
    this.health = 10;
    this.inventory = [];
    this.belongings = [];
    this.companion = null; 
  }

  addItem(item) {
    this.inventory.push(item);
  }

  addBelonging(item) {
    this.belongings.push(item);
  }

  setCompanion(companion) {
    this.companion = companion;
  }

  describe(indent = 0) {
    const pad = " ".repeat(indent);
    console.log(`${pad}${this.name} the ${this.type}`);
    if (this.inventory.length > 0) console.log(`${pad}  Inventory: ${this.inventory.join(", ")}`);
    if (this.belongings.length > 0) console.log(`${pad}  Belongings: ${this.belongings.join(", ")}`);
    if (this.companion) {
      console.log(`${pad}  Companion:`);
      this.companion.describe(indent + 4);
    }
  }

   roll() {
    const result = Math.floor(Math.random() * 20) + 1;
    console.log(`${this.name} rolls a ${result}`);
    return result;
  }
}


const frank = new Character("Frank", "Flea");
frank.addBelonging("small hat");
frank.addBelonging("sunglasses");

const leo = new Character("Leo", "Cat");
leo.setCompanion(frank);

const robin = new Character("Robin", "Adventurer");
robin.inventory = ["sword", "potion", "articfact"];
robin.companion = new Character("Leo");
robin.companion.type = "Cat";
robin.companion.companion = new Character("frank");
robin.companion.companion.inventory = ["small hat", "sunglasses"]

robin.describe();

// Not only does this allow us to create standardized objects for each character, it also ensures that they all have common properties and methods such as roll(). Even the companions can roll now; give it a try! This saves us significant amount of typing since we do not need to manually add this method to each nested object.

// While progress has been made, this is still not the most efficient way to create these objects. In order to effectively create companions, we need to textend the Character class for added specificity.
