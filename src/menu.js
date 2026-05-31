import "./menu.css"
const menuData = [
  {
    category: "APPETIZERS",
    items: [
      { name: "Crispy Calamari", price: "$14", description: "Hand-battered squid rings served with a spicy citrus aioli and fresh lemon wedges." },
      { name: "Garlic Parmesan Wings", price: "$12", description: "Six crisp chicken wings tossed in creamy garlic butter sauce and aged parmesan." },
      { name: "Stuffed Mushrooms", price: "$10", description: "Roasted portobello caps packed with herbed cream cheese, spinach, and toasted breadcrumbs." }
    ]
  },
  {
    category: "SOUPS & SALADS",
    items: [
      { name: "Classic Caesar", price: "$11", description: "Crisp romaine lettuce, shaved parmesan, garlic croutons, house-made Caesar dressing." },
      { name: "Roasted Tomato Basil Soup", price: "$8", description: "Rich and creamy tomato vine soup topped with a drizzle of basil pesto." },
      { name: "Harvest Grain Bowl", price: "$13", description: "Quinoa, roasted sweet potatoes, avocado, wild arugula, maple-tahini vinaigrette dressing." }
    ]
  },
  {
    category: "MAIN COURSES",
    items: [
      { name: "Pan-Seared Salmon", price: "$26", description: "Atlantic salmon fillet, wild rice pilaf, grilled asparagus, lemon-dill butter sauce." },
      { name: "Ribeye Steak", price: "$34", description: "12oz prime beef grilled to preference, garlic mashed potatoes, roasted broccolini." },
      { name: "Truffle Mushroom Pasta", price: "$22", description: "Fettuccine tossed with wild mushrooms, white truffle oil, creamy parmesan sauce." }
    ]
  },
  {
    category: "DESSERTS",
    items: [
      { name: "Molten Chocolate Lava Cake", price: "$9", description: "Warm chocolate cake with a gooey center, served with vanilla bean ice cream." },
      { name: "New York Cheesecake", price: "$8", description: "Classic dense cheesecake finished with a sweet strawberry compote glaze." }
    ]
  },
  {
    category: "BEVERAGES",
    items: [
      { name: "Artisanal Lemonade", price: "$4", description: "Freshly squeezed lemons mixed with pure cane sugar and fresh mint leaves." },
      { name: "Craft Beer / House Wine", price: "$7", description: "Ask your server for our rotating local drafts and seasonal wine selections." }
    ]
  }
];
export default function loadMenu() {
    const container = document.createElement('div');
    // Create Header elements
    const header = document.createElement("header");
    header.className = "menu-header";

    const title = document.createElement("h1");
    title.textContent = "THE GOLDEN FORK BISTRO";

    const subtitle = document.createElement("p");
    subtitle.className = "subtitle";
    subtitle.textContent = "Fresh. Local. Exceptional.";

    header.appendChild(title);
    header.appendChild(subtitle);
    container.appendChild(header);

    // Loop through categories to create sections
    menuData.forEach(catData => {
        const section = document.createElement("section");
        section.className = "menu-section";

        const catTitle = document.createElement("h3");
        catTitle.textContent = catData.category;
        section.appendChild(catTitle);

        const itemList = document.createElement("ul");
        itemList.className = "item-list";

        // Loop through items in each category
        catData.items.forEach(item => {
            const listItem = document.createElement("li");
            listItem.className = "menu-item";

            // Item Heading (Name + Price Wrapper)
            const itemHeader = document.createElement("div");
            itemHeader.className = "item-header";

            const itemName = document.createElement("strong");
            itemName.textContent = item.name;

            const itemPrice = document.createElement("span");
            itemPrice.className = "price";
            itemPrice.textContent = ` — ${item.price}`;

            itemHeader.appendChild(itemName);
            itemHeader.appendChild(itemPrice);

            // Item Description
            const itemDesc = document.createElement("p");
            itemDesc.className = "description";
            itemDesc.textContent = item.description;

            listItem.appendChild(itemHeader);
            listItem.appendChild(itemDesc);
            itemList.appendChild(listItem);
        });

        section.appendChild(itemList);
        container.appendChild(section);
    });
    const contentDiv = document.querySelector("#content");
    contentDiv.appendChild(container);
};