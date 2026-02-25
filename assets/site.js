(function(){
  // Auto update year in footer
  var el = document.getElementById("y");
  if (el) el.textContent = new Date().getFullYear();

  // Optional: highlight current nav link by pathname (works on Pages)
  try{
    var path = location.pathname.split("/").pop() || "index.html";
    var links = document.querySelectorAll(".nav a");
    links.forEach(function(a){
      var href = a.getAttribute("href");
      if (href === path) a.classList.add("active");
    });
  }catch(e){}
})();