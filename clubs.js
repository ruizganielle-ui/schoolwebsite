function showClub(club){
    document.getElementById("mainPage").style.display="none";
    document.getElementById(club).style.display="block";
}

function goBack(){
    document.querySelectorAll(".info-page").forEach(page=>{
        page.style.display="none";
    });
    document.getElementById("mainPage").style.display="block";
}