const input=document.getElementById("addcomme");
const btn=document.getElementById("addBtn");
const comment=document.getElementById("comments");
btn.addEventListener("click",()=>{
    const text=input.value.trim();
    if(text==""){
        alert("Enter a comment");
        return;
    }
    const li=document.createElement("li");
    li.classList.add("commont-item");
    li.setAttribute("data-text",text);
  const p = document.createElement("p");
  p.classList.add("comment-text");
  p.textContent = text;
  const delBtn = document.createElement("button");
  delBtn.classList.add("delete-btn");
  delBtn.innerHTML = '<i class="fa fa-trash"></i>';
   delBtn.addEventListener("click", () => {
    comment.removeChild(li);
  });
   li.appendChild(p);
  li.appendChild(delBtn);
  comment.appendChild(li);
  console.log("Added comment:", li.getAttribute("data-text"));
  input.value = "";

});