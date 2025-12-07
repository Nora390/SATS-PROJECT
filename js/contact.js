document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();

    document.getElementById("contactSuccess").style.display = "block";

    // تفريغ الفورم
    document.getElementById("cname").value = "";
    document.getElementById("cemail").value = "";
    document.getElementById("cmessage").value = "";
});
