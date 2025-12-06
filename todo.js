var addtobutton= document.getElementById("addToDo");
var todocontainer= document.getElementById("todocontainer");
var inputfield= document.getElementById("inputfield");

addtobutton.onclick= function(){
    if(inputfield.value !==""){
   var paragraph= document.createElement("p")
    }
    paragraph.innerText= inputfield.value;
    paragraph.classList.add("paragraphe_style")
    todocontainer.appendChild(paragraph);
    inputfield.value="";
    paragraph.addEventListener("click",function(){
        paragraph.classList.add("bil")
    })
    // dblclick au lieu de dbclick
    paragraph.addEventListener("dblclick",function(){
        todocontainer.removeChild(paragraph);
    })
}
