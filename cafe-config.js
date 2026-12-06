/* ===== YE EK HI FILE BADLEIN: naya cafe = bas ye values badlein =====
   index.html (customer website) aur counter.html (cafe ka counter) dono yahin se naam, number aur menu lete hain. */
window.CAFE_CFG = {
  name: "Demo Cafe",                       // cafe ka naam
  place: "Your City",                      // chhota address (website ke upar)
  eyebrow: "Coffee · Snacks · Shakes",     // naam ke neeche ki line
  address: "Main Road, Your City, State",  // website ke neeche ka poora address
  phone: "9999999999",                     // call number (10 digit)
  wa: "919999999999",                      // WhatsApp number (91 ke saath)
  tables: 6,                               // kitne table hain
  staffPass: "demo123",                    // Swiggy/Zomato staff ka password
  topic: "dc-7f3a9c21b84e56d0",            // order ka private channel (har cafe ka alag, kisi ko na batayein)

  /* Bill par jo likha aayega */
  billName: "Demo Cafe",
  billAddr: "Main Road Your City",
  billPhone: "9999999999",

  /* Menu publish ke liye: cafe ka apna GitHub repo */
  repoOwner: "YOUR-GITHUB-USERNAME",
  repo: "YOUR-REPO-NAME",
  siteUrl: "https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPO-NAME/",

  /* Website ke upar ghoomti line, aur Popular tab ke dishes (menu ke naam bilkul wahi likhein) */
  marquee: "Coffee  ✦  Sandwiches  ✦  Pizza  ✦  Pasta  ✦  Fries  ✦  Shakes  ✦  Desserts  ✦  ",
  pop: ["Cappuccino","Cold Coffee","Peri-Peri Fries","Veg Grilled Sandwich","Margherita Pizza","Oreo Shake","Choco Lava Cake","White Sauce Pasta"],

  /* Menu: [tab, section, emoji, note, "Dish|price;Dish|price"] */
  menu: [
    ["Coffee","Hot Coffee","☕","","Espresso|60;Americano|80;Cappuccino|100;Latte|110;Mocha|130;Hot Chocolate|120"],
    ["Coffee","Cold Coffee","🧊","Extra shot +₹30","Cold Coffee|120;Hazelnut Cold Coffee|140;Iced Americano|100;Cold Coffee with Ice-Cream|150"],
    ["Snacks","Fries","🍟","","Classic Salted Fries|90;Peri-Peri Fries|110;Cheese Fries|130"],
    ["Snacks","Sandwiches","🥪","Cheese +₹20","Veg Grilled Sandwich|90;Paneer Tikka Sandwich|130;Corn & Cheese Sandwich|110;Club Sandwich|150"],
    ["Pizza & Pasta","Pizza","🍕","Cheese burst +₹30","Margherita Pizza|150;Farmhouse Pizza|220;Paneer Tikka Pizza|240"],
    ["Pizza & Pasta","Pasta","🍝","","White Sauce Pasta|170;Red Sauce Pasta|160;Pink Sauce Pasta|180"],
    ["Shakes","Shakes","🥤","","Chocolate Shake|120;Oreo Shake|140;Mango Shake|130;Strawberry Shake|130"],
    ["Desserts","Desserts","🍰","","Brownie|90;Choco Lava Cake|110;Waffle with Chocolate|130;Brownie with Ice-Cream|150"]
  ]
};
