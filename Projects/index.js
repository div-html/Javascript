const users = [
    {
      name: "Divyam Pariyar",
      image: "https://i.pinimg.com/1200x/61/32/ba/6132bafe53604579428d7e27667dc4aa.jpg",
      bio: "BCA student passionate about web development and UI design."
    },
    {
        name: "Divyam Johnson",
        image: "https://i.pinimg.com/736x/20/7d/1a/207d1a42c948ddf6e5a823162c9842e0.jpg",
        bio: "Frontend developer specializing in modern JavaScript frameworks."
    },
    {
        name: "Sophia Brown",
        image: "https://i.pinimg.com/1200x/88/66/6b/88666bdcacb374f05bf5a2819c4def74.jpg",
        bio: "Creative UI/UX designer with a focus on glassmorphism design."
    },
    {
        name: "Rohan Mehta",
        image: "https://i.pinimg.com/1200x/5a/10/5b/5a105b5886dcfa309fa3adcc2df2b3a5.jpg",
        bio: "Backend developer working with databases and APIs."
    },
    {
        name: "Emma Wilson",
        image: "https://i.pinimg.com/1200x/55/5f/ea/555feaa2997c3e7766323fbf3ac4ddbf.jpg",
        bio: "Full-stack enthusiast exploring scalable web applications."
    }
];
function showUsers(arr) {
  arr.forEach(function (user) {
    // Create outer card div
    const card = document.createElement("div");
    card.classList.add("card");

    // Create image
    const img = document.createElement("img");
    img.src = user.image || user.pic || "";
    img.classList.add("bg-img");

    // Create blurred-layer div
    const blurredLayer = document.createElement("div");
    blurredLayer.style.backgroundImage = `url(${user.image || user.pic || ''})`;
    blurredLayer.classList.add("blurred-layer");

    // Create content div
    const content = document.createElement("div");
    content.classList.add("content");

    // Create h3 and paragraph
    const heading = document.createElement("h3");
    heading.textContent = user.name;

    const para = document.createElement("p");
    para.textContent = user.bio;

    // Append heading and paragraph to content
    content.appendChild(heading);
    content.appendChild(para);

    // Append all to card
    card.appendChild(img);
    card.appendChild(blurredLayer);
    card.appendChild(content);

    // Finally, append card to the cards container
    const container = document.querySelector(".cards");
    if (container) container.appendChild(card);
  });
}

showUsers(users);
let error=document.querySelector(".gay");
const inp = document.getElementById('searchInput');
if (inp) {
  inp.addEventListener('input', function (e) {
    const q = e.target.value.trim().toLowerCase();
    const newUsers = users.filter(u => u.name.toLowerCase().includes(q));
    document.querySelector('.cards').innerHTML = '';
    showUsers(newUsers);
  });
}


