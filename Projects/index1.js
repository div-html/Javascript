const users = [
  {
    name: "Aarav Mehta",
    pic: "https://i.pinimg.com/736x/6b/f2/04/6bf2048920d02501127f920f3bfb798c.jpg",
    bio: "Frontend developer who enjoys clean UI and subtle animations."
  },
  {
    name: "Riya Sharma",
    pic: "https://i.pinimg.com/736x/0c/21/b6/0c21b67bafa24169eab7690a995cc65e.jpg",
    bio: "Creative designer focused on minimal aesthetics and visuals."
  },
  {
    name: "Kabir Singh",
    pic: "https://i.pinimg.com/736x/de/b6/cb/deb6cbb6334594491ec4e7eafde02ba0.jpg",
    bio: "Backend enthusiast exploring APIs and scalable systems."
  },
  {
    name: "Ananya Roy",
    pic: "https://i.pinimg.com/736x/ef/8e/8d/ef8e8df49778c43e7eed0cb49579b798.jpg",
    bio: "UX-focused student who loves user psychology and clean layouts."
  },
  {
    name: "Dev Patel",
    pic: "https://i.pinimg.com/736x/56/71/17/56711786a34a8970c3c3d3c23203b45d.jpg",
    bio: "JavaScript nerd building interactive web experiences."
  },
  {
    name: "Sneha Kapoor",
    pic: "https://i.pinimg.com/736x/ae/85/46/ae8546132acb54c937b72d06a1984c48.jpg",
    bio: "Content creator mixing tech, storytelling, and visuals."
  },
  {
    name: "Arjun Verma",
    pic: "https://i.pinimg.com/736x/ac/7c/af/ac7cafec1773df961cc2949147e3458a.jpg",
    bio: "Problem solver interested in performance and system design."
  }
];
const container = document.querySelector(".cards");
function showUsers(arr){
    arr.forEach(function(users){
        let card=document.createElement("div");
        card.classList.add("card");
        let image=document.createElement("img");
        image.setAttribute("src",users.pic);
        let h2=document.createElement("h2");
        h2.textContent=users.name;
        let h4=document.createElement("h4");
        h4.textContent=users.bio;
        let content=document.createElement("div");
        content.classList.add("content");
        content.appendChild(h2);
        content.appendChild(h4);
        card.appendChild(image);
        card.appendChild(content);
        if (container) container.appendChild(card);
  });
}
showUsers(users);
let inp=document.querySelector("#input");

if(inp){    
    inp.addEventListener("input",function(e){
        let val=inp.value.toLowerCase();
        container.innerHTML = "";
        let newUsers=users.filter(function(user){
            return user.name.toLowerCase().startsWith(val);
        });
    if(newUsers.length===0){
        let errorcontainer=document.createElement("div");
        errorcontainer.classList.add("card");
        let error=document.createElement("h2");
        error.textContent="404: User not Found";
        error.style.textAlign="center";
        error.style.color="#fff"
        errorcontainer.appendChild(error);
        container.appendChild(errorcontainer);
    }else{
         showUsers(newUsers);
    }
   
   
    }); 

}
