require('dotenv').config();
const mongoose = require('mongoose');
const Event = require('./models/Event');

const seedData = [
  // --- ANCIENT ERA (Before 500 CE) ---
  { title: "Construction of Great Pyramid of Giza", description: "Fourth Dynasty pharaoh Khufu builds the Great Pyramid.", startYear: -2560, endYear: -2540, region: "Middle East", civilization: "Ancient Egypt", keyFigures: ["Pharaoh Khufu"] },
  { title: "Fall of Troy", description: "Semi-legendary conflict between Greeks and Trojans.", startYear: -1250, endYear: -1250, region: "Europe", civilization: "Mycenaean Greece", keyFigures: ["Hector", "Achilles"] },
  { title: "Roman Empire Founded", description: "Augustus Caesar becomes the first Roman Emperor.", startYear: -27, endYear: -27, region: "Europe", civilization: "Roman Empire", keyFigures: ["Augustus"] },
  { title: "Life of Jesus Christ", description: "The foundation of Christianity in Judea.", startYear: 1, endYear: 33, region: "Middle East", civilization: "Roman Judea", keyFigures: ["Jesus of Nazareth"] },
  { title: "Gupta Empire (Golden Age of India)", description: "Period of great achievements in arts, science, and math.", startYear: 320, endYear: 550, region: "South Asia", civilization: "Indian", keyFigures: ["Chandragupta I"] },

  // --- MEDIEVAL ERA (500 - 1500 CE) ---
  { title: "Founding of Islam", description: "Prophet Muhammad establishes the religion of Islam.", startYear: 610, endYear: 632, region: "Middle East", civilization: "Arabian", keyFigures: ["Muhammad"] },
  { title: "Viking Age Britain", description: "Scandinavian seafarers raid and settle in Britain.", startYear: 793, endYear: 1066, region: "Europe", civilization: "Viking", keyFigures: ["Alfred the Great"] },
  { title: "Heian Period Japan", description: "Classical era of Japanese court life and literature.", startYear: 794, endYear: 1185, region: "East Asia", civilization: "Japanese", keyFigures: ["Murasaki Shikibu"] },
  { title: "The Crusades", description: "Religious wars fought in the Middle East.", startYear: 1096, endYear: 1291, region: "Middle East", civilization: "Crusader States", keyFigures: ["Saladin", "Richard the Lionheart"] },
  { title: "Genghis Khan Unites Mongols", description: "Founding of the largest contiguous land empire.", startYear: 1206, endYear: 1227, region: "East Asia", civilization: "Mongol Empire", keyFigures: ["Genghis Khan"] },
  { title: "Black Death (Plague)", description: "Pandemic killing 30-60% of Europe's population.", startYear: 1347, endYear: 1351, region: "Europe", civilization: "Medieval Europe", keyFigures: [] },
  
  // --- EARLY MODERN (1500 - 1800 CE) ---
  { title: "Columbus Reaches Americas", description: "Christopher Columbus arrives in the Bahamas.", startYear: 1492, endYear: 1492, region: "Americas", civilization: "Spanish Empire", keyFigures: ["Christopher Columbus"] },
  { title: "Protestant Reformation", description: "Martin Luther challenges the Catholic Church.", startYear: 1517, endYear: 1648, region: "Europe", civilization: "Holy Roman Empire", keyFigures: ["Martin Luther"] },
  { title: "Mughal Empire in India", description: "Taj Mahal construction and cultural peak.", startYear: 1526, endYear: 1857, region: "South Asia", civilization: "Mughal", keyFigures: ["Akbar the Great", "Shah Jahan"] },
  { title: "French Revolution", description: "Fall of the Bastille; rise of democracy.", startYear: 1789, endYear: 1799, region: "Europe", civilization: "France", keyFigures: ["Napoleon Bonaparte", "Louis XVI"] },
  
  // --- MODERN ERA (1800 - Present) ---
  { title: "Industrial Revolution", description: "Shift from agrarian to industrial economy.", startYear: 1760, endYear: 1840, region: "Europe", civilization: "British Empire", keyFigures: ["James Watt"] },
  { title: "American Civil War", description: "War between Union and Confederacy over slavery.", startYear: 1861, endYear: 1865, region: "North America", civilization: "USA", keyFigures: ["Abraham Lincoln"] },
  { title: "World War I", description: "The Great War; reshaping of global borders.", startYear: 1914, endYear: 1918, region: "Global", civilization: "Global", keyFigures: ["Archduke Franz Ferdinand"] },
  { title: "World War II", description: "Global conflict between Axis and Allied powers.", startYear: 1939, endYear: 1945, region: "Global", civilization: "Global", keyFigures: ["Winston Churchill", "Hitler", "FDR"] },
  { title: "Indian Independence", description: "India gains freedom from British rule.", startYear: 1947, endYear: 1947, region: "South Asia", civilization: "Indian", keyFigures: ["Mahatma Gandhi", "Jawaharlal Nehru"] },
  { title: "Moon Landing", description: "Neil Armstrong walks on the moon.", startYear: 1969, endYear: 1969, region: "North America", civilization: "USA", keyFigures: ["Neil Armstrong"] },
  { title: "Fall of the Berlin Wall", description: "Symbolic end of the Cold War.", startYear: 1989, endYear: 1989, region: "Europe", civilization: "Germany", keyFigures: ["Mikhail Gorbachev"] },
  { title: "Rise of the Internet", description: "World Wide Web becomes public.", startYear: 1991, endYear: 2000, region: "Global", civilization: "Global", keyFigures: ["Tim Berners-Lee"] },
  { title: "COVID-19 Pandemic", description: "Global pandemic impacting economies and societies.", startYear: 2020, endYear: 2022, region: "Global", civilization: "Global", keyFigures: [] }
];

async function seedDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Event.deleteMany({}); // Clear old data
    await Event.insertMany(seedData);
    console.log("✅ Massive Database Seeded! (Ancient to Modern)");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seedDB();