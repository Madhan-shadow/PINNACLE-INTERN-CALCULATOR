var outputScreen = document.getElementById("out-screen");

function display(val){
    outputScreen.value += val;
    outputScreen.scrollLeft=outputScreen.scrollWidth;
}

function calculate(){
    try{
       outputScreen.value=eval(outputScreen.value);
    }
    catch(err){
        alert("⚠️ Invalid input!\n🔴 Please don’t enter two arithmetic operators in a row \n(like 👉 ++, --, **).");

    }
}

function Clear() {
    outputScreen.value= "";
}

function del(){
    outputScreen.value=outputScreen.value.slice(0,-1);
}
